// Focused tests for lib/contact-route.ts using Node's built-in test runner
// (no extra dependencies). Run with: node --test lib/contact-route.test.ts
//
// The Resend client is injected as a fake so these tests are fully offline and
// deterministic. No real emails are ever sent and no secrets are used.

import { test } from "node:test";
import assert from "node:assert/strict";

import { MAX_BODY_BYTES, CONTACT_SUBJECT, processContactSubmission } from "./contact-route.ts";
import type { ContactPayload } from "./contact.ts";
import type { ContactResendClient } from "./contact-route.ts";
import type { CreateEmailOptions } from "resend";

const validPayload: ContactPayload = {
  firstName: "Alex",
  businessName: "Maple Street Café",
  email: "alex@maplestreet.com",
  phone: "(555) 123-4567",
  service: "Local SEO",
  message: "Help us rank locally.",
};

const config = {
  apiKey: "re_test_fake",
  from: "hello@getcendrel.com",
  to: "sam@getcendrel.com",
};

/** Build a fake Resend client that resolves with a successful send. */
function okResend(id = "email_test"): ContactResendClient {
  return {
    emails: {
      send: async () => ({
        data: { id },
        error: null,
        headers: null,
      }),
    },
  };
}

/** Build a fake Resend client that throws (network / infrastructure failure). */
function throwingResend(): ContactResendClient {
  return {
    emails: {
      send: async () => {
        throw new Error("Network error");
      },
    },
  };
}

/** Build a fake Resend client that returns an API-level error. */
function apiErrorResend(message = "Invalid API key"): ContactResendClient {
  return {
    emails: {
      send: async () => ({
        data: null,
        error: { message, statusCode: 401, name: "invalid_api_key" },
        headers: null,
      }),
    },
  };
}

test("exposes the 32 KiB body limit and fixed subject constants", () => {
  assert.equal(MAX_BODY_BYTES, 32 * 1024);
  assert.equal(CONTACT_SUBJECT, "New Cendrel Consultation Request");
});

test("returns 200 with an email id for a valid payload", async () => {
  const result = await processContactSubmission({
    body: validPayload,
    config,
    resend: okResend("email_abc"),
  });
  assert.deepEqual(result, { ok: true, id: "email_abc" });
});

test("sends a plain-text email with server-controlled from/to, customer replyTo, and subject", async () => {
  let received: CreateEmailOptions | undefined;
  const resend: ContactResendClient = {
    emails: {
      send: async (options) => {
        received = options;
        return { data: { id: "email_1" }, error: null, headers: null };
      },
    },
  };

  const result = await processContactSubmission({
    body: validPayload,
    config,
    resend,
  });

  assert.equal(result.ok, true);
  assert.ok(received, "Resend.send should have been called");

  // Server-controlled sender and fixed recipient.
  assert.equal(received.from, "hello@getcendrel.com");
  assert.equal(received.to, "sam@getcendrel.com");
  assert.equal(received.subject, CONTACT_SUBJECT);

  // Reply-To is the validated customer email.
  assert.equal(received.replyTo, validPayload.email);

  // Text body contains the customer details.
  assert.ok(received.text, "expected a text body");
  assert.match(received.text as string, new RegExp(validPayload.email));
  assert.match(received.text as string, new RegExp(validPayload.firstName));
  assert.match(received.text as string, new RegExp(validPayload.businessName));

  // All six contact fields are transmitted with their labels.
  for (const label of ["First name:", "Business name:", "Email:", "Phone:", "Service:", "Message:"]) {
    assert.match(received.text as string, new RegExp(label));
  }

  // Present optional values render through.
  assert.match(received.text as string, /Phone:\n\(555\) \d{3}-\d{4}/);
  assert.match(received.text as string, new RegExp(validPayload.service));
  assert.match(received.text as string, new RegExp(validPayload.message));
});

test("renders empty optional fields as 'Not provided' in the email", async () => {
  let phoneless: CreateEmailOptions | undefined;
  await processContactSubmission({
    body: { ...validPayload, phone: "", service: "" },
    config,
    resend: {
      emails: {
        send: async (options) => {
          phoneless = options;
          return { data: { id: "email_2" }, error: null, headers: null };
        },
      },
    },
  });

  assert.ok(phoneless?.text);
  assert.match(phoneless.text as string, /Phone:\nNot provided/);
  assert.match(phoneless.text as string, /Service:\nNot provided/);
  // Required fields are still present when an optional value is empty.
  assert.match(phoneless.text as string, new RegExp(validPayload.firstName));
  assert.match(phoneless.text as string, new RegExp(validPayload.email));
});

test("uses a custom subject when provided", async () => {
  let received: CreateEmailOptions | undefined;
  const resend: ContactResendClient = {
    emails: {
      send: async (options) => {
        received = options;
        return { data: { id: "email_1" }, error: null, headers: null };
      },
    },
  };

  await processContactSubmission({
    body: validPayload,
    config: { ...config, subject: "Custom Subject" },
    resend,
  });

  assert.equal(received?.subject, "Custom Subject");
});

test("rejects a non-object payload with 400", async () => {
  const result = await processContactSubmission({
    body: ["not", "an", "object"],
    config,
    resend: okResend(),
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 400);
  assert.match(result.message, /form/);
});

test("rejects a missing required field with 400", async () => {
  const rest = { ...validPayload };
  delete (rest as { firstName?: string }).firstName;
  const result = await processContactSubmission({ body: rest, config, resend: okResend() });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 400);
  assert.match(result.message, /First name/);
});

test("rejects an unsupported service with 400", async () => {
  const result = await processContactSubmission({
    body: { ...validPayload, service: "Window Cleaning" },
    config,
    resend: okResend(),
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 400);
  assert.match(result.message, /select one of the available services/i);
});

test("rejects an invalid email with 400", async () => {
  const result = await processContactSubmission({
    body: { ...validPayload, email: "not-an-email" },
    config,
    resend: okResend(),
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 400);
  assert.match(result.message, /valid email/i);
});

test("returns 500 when the API key is missing", async () => {
  const result = await processContactSubmission({
    body: validPayload,
    config: { apiKey: "", from: config.from, to: config.to },
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 500);
  assert.match(result.message, /not configured/);
});

test("returns 500 when the recipient is missing", async () => {
  const result = await processContactSubmission({
    body: validPayload,
    config: { apiKey: config.apiKey, from: config.from, to: "" },
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 500);
});

test("returns 500 when the sender is missing", async () => {
  const result = await processContactSubmission({
    body: validPayload,
    config: { apiKey: config.apiKey, from: "", to: config.to },
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 500);
});

test("returns 502 when Resend throws (provider failure)", async () => {
  const result = await processContactSubmission({
    body: validPayload,
    config,
    resend: throwingResend(),
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 502);
  assert.match(result.message, /unavailable/);
});

test("returns 502 when Resend returns an API error", async () => {
  const result = await processContactSubmission({
    body: validPayload,
    config,
    resend: apiErrorResend("Invalid API key"),
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.status, 502);
  assert.match(result.message, /email service failed to send/i);
});

test("does not call Resend when the payload is invalid", async () => {
  let called = false;
  const resend: ContactResendClient = {
    emails: {
      send: async () => {
        called = true;
        return { data: { id: "x" }, error: null, headers: null };
      },
    },
  };
  await processContactSubmission({ body: "not-json", config, resend });
  assert.equal(called, false);
});

test("does not call Resend when configuration is missing", async () => {
  let called = false;
  const resend: ContactResendClient = {
    emails: {
      send: async () => {
        called = true;
        return { data: { id: "x" }, error: null, headers: null };
      },
    },
  };
  await processContactSubmission({
    body: validPayload,
    config: { apiKey: "", from: config.from, to: config.to },
    resend,
  });
  assert.equal(called, false);
});
