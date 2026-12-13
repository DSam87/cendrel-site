// Core, framework-agnostic logic for the POST /api/contact route.
//
// This module contains only Node-friendly logic (validation, email assembly,
// and the Resend call) so it can be unit-tested with Node's built-in test
// runner without any HTTP or Next.js dependencies. The thin route handler in
// app/api/contact/route.ts is responsible for HTTP concerns (method, body
// size, content type, JSON parsing) and delegates here once it has a parsed
// JSON body.

import { validateContact } from "./contact.ts";
import type { ContactPayload } from "./contact.ts";
import { Resend } from "resend";
import type { CreateEmailOptions, CreateEmailResponse } from "resend";
import { verifyTurnstileToken } from "./turnstile.ts";
import type { TurnstileVerifier, TurnstileVerificationResult } from "./turnstile.ts";

/** Hard cap on the request body size: 32 KiB. */
export const MAX_BODY_BYTES = 32 * 1024;

/** Fixed, server-controlled subject for incoming consultation requests. */
export const CONTACT_SUBJECT = "New Cendrel Consultation Request";

/** Configuration required to send a contact email. */
export interface ContactSubmissionConfig {
  /** Resend API key (from RESEND_API_KEY). Kept out of responses. */
  apiKey: string;
  /** Server-controlled sender (from CONTACT_FROM_EMAIL). */
  from: string;
  /** Fixed recipient for consultation notifications (from CONTACT_EMAIL). */
  to: string;
  /** Optional subject override; defaults to {@link CONTACT_SUBJECT}. */
  subject?: string;
  /**
   * Turnstile secret key (from TURNSTILE_SECRET_KEY). When present, the bot
   * check in the body is verified against Cloudflare before the email is sent.
   * Kept out of responses.
   */
  turnstileSecretKey?: string;
}

/** Runtime context for the Turnstile bot check. */
export interface TurnstileContext {
  /** Expected action value (production checks). */
  action?: string;
  /** Allowed hostnames (production checks). */
  allowedHostnames?: string[];
  /** Whether this is a production deployment (enforces action/hostname). */
  isProduction?: boolean;
  /** Optional site key (used for test-credential detection). */
  siteKey?: string;
}

/**
 * A minimal structural view of the Resend client's `emails.send` surface that
 * this module depends on. Injectable in tests so no network call is required.
 */
export interface ContactResendClient {
  emails: {
    send(options: CreateEmailOptions): Promise<CreateEmailResponse>;
  };
}

/** Result of {@link processContactSubmission}. */
export type ContactSubmissionResult =
  | { ok: true; id: string }
  | { ok: false; status: number; message: string };

export interface ContactSubmissionInput {
  /** The already-parsed request body (any shape). */
  body: unknown;
  /** Provider configuration. */
  config: ContactSubmissionConfig;
  /**
   * Injectable Resend client. Defaults to a real client built from
   * `config.apiKey`. Tests pass a fake to avoid network calls.
   */
  resend?: ContactResendClient;
  /**
   * Runtime context for the Turnstile bot check. When `config.turnstileSecretKey`
   * is set, the token in the body is verified before the email is sent.
   */
  turnstile?: TurnstileContext;
  /**
   * Injectable verifier. Defaults to {@link verifyTurnstileToken}. Tests pass a
   * fake to avoid network calls.
   */
  turnstileVerifier?: TurnstileVerifier;
}

/** Render the validated payload as a plain-text email body. */
function buildContactEmailText(data: ContactPayload): string {
  // All six contact fields are always included. Optional fields (service,
  // phone, message) render as "Not provided" when empty so the notification
  // always shows every field.
  const sections: string[] = [
    `First name:\n${data.firstName.trim() || "Not provided"}`,
    `Business name:\n${data.businessName.trim() || "Not provided"}`,
    `Email:\n${data.email.trim() || "Not provided"}`,
    `Phone:\n${data.phone.trim() || "Not provided"}`,
    `Service:\n${data.service.trim() || "Not provided"}`,
    `Message:\n${data.message.trim() || "Not provided"}`,
  ];

  return `New contact form submission\n\n${sections.join("\n\n")}`;
}

/**
 * Validate a contact submission and, when valid, send it to Resend.
 *
 * Returns a structured result carrying the HTTP status code the route should
 * respond with. Status mapping:
 *   - 400: payload failed validation or the bot check failed
 *   - 500: provider configuration is missing (env vars)
 *   - 502: Resend failed (network error or provider API rejection)
 *   - 200: email accepted by Resend (id returned)
 *
 * No secret or customer data is ever placed in `message`.
 */
export async function processContactSubmission(
  input: ContactSubmissionInput,
): Promise<ContactSubmissionResult> {
  const { body, config } = input;

  // 1. Validate the payload shape with the shared validator.
  const validation = validateContact(body);
  if (!validation.ok) {
    const detail = validation.errors
      .map((error) => `${error.field}: ${error.message}`)
      .join("; ");
    return {
      ok: false,
      status: 400,
      message: detail || "Invalid contact payload.",
    };
  }
  const data: ContactPayload = validation.data;

  // 2. Ensure provider configuration is present before touching Resend.
  //    The Turnstile secret key is mandatory: without it, Resend must never be
  //    called, so a missing or blank key fails closed with a 500.
  if (
    !config.apiKey ||
    !config.from ||
    !config.to ||
    !config.turnstileSecretKey?.trim()
  ) {
    return {
      ok: false,
      status: 500,
      message: "Contact email is not configured. Please try again later.",
    };
  }
  const turnstileSecretKey = config.turnstileSecretKey as string;

  // 3. Verify the Turnstile bot check. The secret key is mandatory (checked
  //    above), so verification always runs before Resend. The token lives in
  //    the body as `turnstileToken` and is never a contact field.
  const turnstileToken =
    typeof (body as { turnstileToken?: unknown })?.turnstileToken === "string"
      ? ((body as { turnstileToken?: string }).turnstileToken as string)
      : "";
  const verifier = input.turnstileVerifier ?? verifyTurnstileToken;
  let turnstileResult: TurnstileVerificationResult;
  try {
    turnstileResult = await verifier({
      token: turnstileToken,
      secretKey: turnstileSecretKey,
      action: input.turnstile?.action ?? "",
      allowedHostnames: input.turnstile?.allowedHostnames ?? [],
      isProduction: input.turnstile?.isProduction ?? false,
      siteKey: input.turnstile?.siteKey,
    });
  } catch {
    // A thrown verification error is an unexpected server-side failure. Fail
    // closed: never reach Resend on a verification error.
    return {
      ok: false,
      status: 500,
      message: "The contact form could not be verified. Please try again later.",
    };
  }
  if (!turnstileResult.ok) {
    return {
      ok: false,
      status: turnstileResult.status,
      message: turnstileResult.message,
    };
  }

  const subject = config.subject || CONTACT_SUBJECT;

  // 4. Build the Resend client (injectable for tests) and send.
  const resend: ContactResendClient = input.resend ?? new Resend(config.apiKey);

  const emailOptions: CreateEmailOptions = {
    from: config.from,
    to: config.to,
    subject,
    replyTo: data.email,
    text: buildContactEmailText(data),
  };

  let response: CreateEmailResponse;
  try {
    response = await resend.emails.send(emailOptions);
  } catch {
    // Network / infrastructure failure reaching the provider.
    return {
      ok: false,
      status: 502,
      message: "The email service is currently unavailable. Please try again later.",
    };
  }

  // 4. Resend returned an API-level error (bad key, invalid domain, quota, ...).
  if (response.error) {
    return {
      ok: false,
      status: 502,
      message: "The email service failed to send your message. Please try again later.",
    };
  }

  // 5. Success.
  if (response.data) {
    return { ok: true, id: response.data.id };
  }

  return {
    ok: false,
    status: 502,
    message: "The email service failed to send your message. Please try again later.",
  };
}
