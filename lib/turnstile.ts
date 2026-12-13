const SITEVERIFY_ENDPOINT =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const SITEVERIFY_TIMEOUT_MS = 10_000;
const MAX_TOKEN_LENGTH = 2048;
const CONTACT_ACTION = "contact";
const CONTACT_HOSTNAMES = new Set(["getcendrel.com", "www.getcendrel.com"]);

// Official Cloudflare test credentials. These are public and never valid here
// in production. See https://developers.cloudflare.com/turnstile/troubleshooting/testing/
const PASSING_TEST_SECRET = "1x0000000000000000000000000000000AA";
const TEST_SECRET_KEYS = new Set([
  PASSING_TEST_SECRET,
  "2x0000000000000000000000000000000AA",
  "3x0000000000000000000000000000000AA",
]);
const TEST_SITE_KEYS = new Set([
  "1x00000000000000000000AA",
  "2x00000000000000000000AB",
  "1x00000000000000000000BB",
  "2x00000000000000000000BB",
  "3x00000000000000000000FF",
]);

const FAILURES = {
  missing_token: [400, "No bot-check token was provided."],
  invalid_token: [400, "The bot-check token was invalid. Try again."],
  timeout_or_duplicate: [400, "The bot check expired or was already used. Complete a new challenge and try again."],
  action_mismatch: [400, "The bot-check did not match this form. Try again."],
  hostname_mismatch: [400, "The bot-check origin did not match. Try again."],
  config_missing: [500, "The contact form is not configured. Try later."],
  test_credentials_in_production: [500, "The contact form is misconfigured. Try later."],
  verification_failed: [502, "The bot-check service could not complete verification. Try again."],
} as const;

type TurnstileErrorReason = keyof typeof FAILURES;

export type TurnstileVerificationResult =
  | { ok: true; status: 200; message: string }
  | { ok: false; reason: TurnstileErrorReason; status: number; message: string };

export interface TurnstileVerifyInput {
  token: string;
  secretKey: string;
  isProduction: boolean;
  siteKey?: string;
  fetch?: typeof fetch;
}

export type TurnstileVerifier = (
  input: TurnstileVerifyInput,
) => Promise<TurnstileVerificationResult>;

function fail(reason: TurnstileErrorReason): TurnstileVerificationResult {
  const [status, message] = FAILURES[reason];
  return { ok: false, reason, status, message };
}

function mapErrorCodes(codes: string[]): TurnstileErrorReason {
  if (codes.includes("missing-input-secret") || codes.includes("invalid-input-secret")) {
    return "config_missing";
  }
  if (codes.includes("bad-request") || codes.includes("internal-error")) {
    return "verification_failed";
  }
  if (codes.includes("timeout-or-duplicate")) return "timeout_or_duplicate";
  if (codes.includes("missing-input-response")) return "missing_token";
  return "invalid_token";
}

function isErrorCodeArray(value: unknown): value is string[] {
  return Array.isArray(value) &&
    value.every((code) => typeof code === "string" && code.length > 0);
}

export async function verifyTurnstileToken({
  token,
  secretKey,
  isProduction,
  siteKey,
  fetch: fetchImpl = fetch,
}: TurnstileVerifyInput): Promise<TurnstileVerificationResult> {
  if (!token.trim()) return fail("missing_token");
  if (token.length > MAX_TOKEN_LENGTH) return fail("invalid_token");

  const secret = secretKey.trim();
  const site = siteKey?.trim();
  if (!secret || (isProduction && !site)) return fail("config_missing");
  if (isProduction && (TEST_SECRET_KEYS.has(secret) || (site && TEST_SITE_KEYS.has(site)))) {
    return fail("test_credentials_in_production");
  }

  let payload: unknown;
  try {
    const signal = AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS);
    const response = await fetchImpl(SITEVERIFY_ENDPOINT, {
      method: "POST",
      redirect: "error",
      signal,
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!response.ok) return fail("verification_failed");
    payload = await response.json();
    signal.throwIfAborted();
  } catch {
    return fail("verification_failed");
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return fail("verification_failed");
  }
  const data = payload as Record<string, unknown>;
  const codes = data["error-codes"];
  if (data.success === false) {
    return fail(isErrorCodeArray(codes) ? mapErrorCodes(codes) : "verification_failed");
  }
  if (data.success !== true ||
    (codes !== undefined && (!isErrorCodeArray(codes) || codes.length > 0))) {
    return fail("verification_failed");
  }

  // Cloudflare's dummy success response always uses example.com and omits action.
  const dummySuccess = !isProduction && secret === PASSING_TEST_SECRET &&
    data.hostname === "example.com" && data.action === undefined;
  if (!dummySuccess) {
    if (data.action !== CONTACT_ACTION) return fail("action_mismatch");
    if (typeof data.hostname !== "string" ||
      !CONTACT_HOSTNAMES.has(data.hostname.toLowerCase())) {
      return fail("hostname_mismatch");
    }
  }

  return { ok: true, status: 200, message: "ok" };
}
