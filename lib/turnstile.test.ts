import assert from "node:assert/strict";
import { test } from "node:test";

import { verifyTurnstileToken, type TurnstileVerifyInput } from "./turnstile.ts";

const input: TurnstileVerifyInput = {
  token: "challenge-token",
  secretKey: "fake-production-secret",
  siteKey: "fake-production-sitekey",
  isProduction: true,
};
const success = { success: true, action: "contact", hostname: "getcendrel.com", "error-codes": [] };
const passingTestSecret = "1x0000000000000000000000000000000AA";

function verifyResponse(body: unknown, overrides?: Partial<TurnstileVerifyInput>) {
  return verifyTurnstileToken({
    ...input,
    ...overrides,
    fetch: async () => Response.json(body),
  });
}

test("accepts only the two exact Cendrel hostnames for a production contact action", async () => {
  for (const hostname of ["getcendrel.com", "www.getcendrel.com"]) {
    assert.equal((await verifyResponse({ ...success, hostname })).ok, true);
  }
  for (const hostname of [undefined, "", null, 1, "example.com", "getcendrel.com.attacker.test",
    "https://getcendrel.com", "getcendrel.com:443", "www.getcendrel.com."]) {
    const result = await verifyResponse({ ...success, hostname });
    assert.ok(!result.ok, String(hostname));
    assert.equal(result.reason, "hostname_mismatch", String(hostname));
  }
  for (const action of [undefined, "", "signup", "CONTACT", 1]) {
    const result = await verifyResponse({ ...success, action });
    assert.ok(!result.ok);
    assert.equal(result.reason, "action_mismatch");
  }
});

test("maps Siteverify error-codes to client, configuration or gateway errors", async () => {
  for (const [code, reason, status] of [
    ["timeout-or-duplicate", "timeout_or_duplicate", 400],
    ["invalid-input-response", "invalid_token", 400],
    ["missing-input-response", "missing_token", 400],
    ["invalid-input-secret", "config_missing", 500],
    ["missing-input-secret", "config_missing", 500],
    ["bad-request", "verification_failed", 502],
    ["internal-error", "verification_failed", 502],
    ["future-code", "invalid_token", 400],
  ] as const) {
    const result = await verifyResponse({ success: false, "error-codes": [code] });
    assert.ok(!result.ok);
    assert.equal(result.reason, reason);
    assert.equal(result.status, status);
    if (code === "timeout-or-duplicate") assert.match(result.message, /expired or was already used/);
  }
});

test("rejects malformed and contradictory Siteverify responses", async () => {
  for (const response of [
    null, [], 0, "success", {}, { ...success, success: "true" },
    { success: false }, { success: false, error_codes: ["timeout-or-duplicate"] },
    { success: false, "error-codes": "timeout-or-duplicate" },
    { ...success, "error-codes": [null] }, { ...success, "error-codes": ["internal-error"] },
  ]) {
    const result = await verifyResponse(response);
    assert.ok(!result.ok);
    assert.equal(result.reason, "verification_failed");
    assert.equal(result.status, 502);
  }
});

test("fails closed for transport errors, non-OK HTTP responses and invalid JSON", async () => {
  for (const fetch of [
    async () => { throw new Error("network error"); },
    async () => Response.json(success, { status: 503 }),
    async () => new Response("invalid JSON"),
  ]) {
    const result = await verifyTurnstileToken({ ...input, fetch });
    assert.ok(!result.ok);
    assert.equal(result.reason, "verification_failed");
    assert.equal(result.status, 502);
  }
});

test("rejects invalid tokens and missing configuration before contacting Cloudflare", async (t) => {
  const fetch = t.mock.fn(async () => Response.json(success));
  for (const [overrides, status] of [
    [{ token: "" }, 400], [{ token: " " }, 400], [{ token: "a".repeat(2049) }, 400],
    [{ secretKey: "" }, 500], [{ secretKey: " " }, 500],
    [{ siteKey: undefined }, 500], [{ siteKey: " " }, 500],
  ] as const) {
    const result = await verifyTurnstileToken({ ...input, ...overrides, fetch });
    assert.ok(!result.ok);
    assert.equal(result.status, status);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("blocks every official test site key and secret in production before Siteverify", async (t) => {
  const fetch = t.mock.fn(async () => Response.json(success));
  const officialKeys = [
    { siteKey: "1x00000000000000000000AA" },
    { siteKey: "2x00000000000000000000AB" },
    { siteKey: "1x00000000000000000000BB" },
    { siteKey: "2x00000000000000000000BB" },
    { siteKey: "3x00000000000000000000FF" },
    { secretKey: ` ${passingTestSecret} ` },
    { secretKey: "2x0000000000000000000000000000000AA" },
    { secretKey: "3x0000000000000000000000000000000AA" },
  ];
  for (const keys of officialKeys) {
    const result = await verifyTurnstileToken({ ...input, ...keys, fetch });
    assert.ok(!result.ok);
    assert.equal(result.reason, "test_credentials_in_production");
    assert.equal(result.status, 500);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("supports Cloudflare's documented dummy success only with the passing test secret outside production", async () => {
  const dummy = { success: true, hostname: "example.com", "error-codes": [] };
  const local = { isProduction: false, secretKey: passingTestSecret };
  assert.equal((await verifyResponse(dummy, local)).ok, true);
  assert.equal((await verifyResponse(dummy, { isProduction: false })).ok, false);
  assert.equal((await verifyResponse({ ...dummy, action: "signup" }, local)).ok, false);
  assert.equal((await verifyResponse({ ...dummy, hostname: "other.example" }, local)).ok, false);
});

test("posts the form-encoded secret and token to the official Siteverify endpoint", async () => {
  const fetch: typeof globalThis.fetch = async (url, init) => {
    assert.equal(String(url), "https://challenges.cloudflare.com/turnstile/v0/siteverify");
    assert.equal(init?.method, "POST");
    assert.equal(init?.redirect, "error");
    assert.ok(init?.body instanceof URLSearchParams);
    assert.deepEqual(Object.fromEntries(init.body), { secret: input.secretKey, response: input.token });
    return Response.json(success);
  };
  assert.equal((await verifyTurnstileToken({ ...input, fetch })).ok, true);
});

test("applies the 10-second deadline to the request and body parsing", async (t) => {
  const timeout = t.mock.method(AbortSignal, "timeout", (ms: number) => {
    assert.equal(ms, 10_000);
    return signal.signal;
  });
  const signal = new AbortController();
  const fetch: typeof globalThis.fetch = async (_url, init) => {
    assert.equal(init?.signal, signal.signal);
    return {
      ok: true,
      json: async () => {
        signal.abort(new DOMException("Timed out", "TimeoutError"));
        return success;
      },
    } as Response;
  };
  const result = await verifyTurnstileToken({ ...input, fetch });
  assert.ok(!result.ok);
  assert.equal(result.reason, "verification_failed");
  assert.equal(timeout.mock.callCount(), 1);
});
