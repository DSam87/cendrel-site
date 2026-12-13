// Focused validation tests for lib/contact.ts using Node's built-in test
// runner (no extra dependencies). Run with: node --test lib/contact.test.ts

import { test } from "node:test";
import assert from "node:assert/strict";

import { validateContact, CONTACT_SERVICE_OPTIONS } from "\.\/contact.ts";
import type { ContactPayload } from "\.\/contact.ts";

const validPayload: ContactPayload = {
  firstName: "Alex",
  businessName: "Maple Street Café",
  email: "alex@maplestreet.com",
  service: "Local SEO",
  phone: "(555) 123-4567",
  message: "Help us rank locally.",
};

test("returns normalized data for a valid payload", () => {
  const result = validateContact(validPayload);
  assert.ok(result.ok);
  if (!result.ok) return;
  assert.deepEqual(result.data, validPayload);
});

test("trims required values and returns the trimmed copies", () => {
  const result = validateContact({
    firstName: "  Alex  ",
    businessName: "  Maple  ",
    email: "  alex@maplestreet.com  ",
    service: "  Local SEO  ",
    message: "  Help us rank locally.  ",
  });
  assert.ok(result.ok);
  if (!result.ok) return;
  assert.deepEqual(result.data, {
    firstName: "Alex",
    businessName: "Maple",
    email: "alex@maplestreet.com",
    service: "Local SEO",
    phone: "",
    message: "Help us rank locally.",
  });
});

test("trims optional service and message when present", () => {
  const result = validateContact({
    ...validPayload,
    service: "  Something else  ",
    message: "  notes  ",
  });
  assert.ok(result.ok);
  if (!result.ok) return;
  assert.equal(result.data.service, "Something else");
  assert.equal(result.data.message, "notes");
});

test("rejects a non-object payload (array)", () => {
  const result = validateContact(["a", "b"]);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.errors.length, 1);
  assert.equal(result.errors[0].field, "form");
});

test("rejects null, primitives, and functions", () => {
  for (const bad of [null, undefined, 42, "nope", {}, () => {}]) {
    const result = validateContact(bad);
    assert.equal(result.ok, false, `expected rejection for ${String(bad)}`);
  }
});

test("rejects a missing required field", () => {
  const rest = { ...validPayload };
  delete (rest as { firstName?: string }).firstName;
  const result = validateContact(rest);
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.ok(result.errors.some((e) => e.field === "firstName"));
});

test("rejects whitespace-only required fields", () => {
  const result = validateContact({
    firstName: "   ",
    businessName: "Maple",
    email: "alex@maplestreet.com",
    service: "",
    message: "",
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.ok(result.errors.some((e) => e.field === "firstName"));
});

test("rejects empty required fields", () => {
  const result = validateContact({
    firstName: "",
    businessName: "",
    email: "",
    service: "",
    message: "",
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  const fields = result.errors.map((e) => e.field).sort();
  assert.deepEqual(fields, ["businessName", "email", "firstName"]);
});

test("rejects incorrect field types for required fields", () => {
  const result = validateContact({
    firstName: 123,
    businessName: true,
    email: null,
    service: "",
    message: "",
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  const fields = result.errors.map((e) => e.field).sort();
  assert.deepEqual(fields, ["businessName", "email", "firstName"]);
});

test("rejects incorrect field types for optional fields", () => {
  const result = validateContact({
    ...validPayload,
    service: 5,
    message: {},
  });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.ok(result.errors.some((e) => e.field === "service"));
  assert.ok(result.errors.some((e) => e.field === "message"));
});

test("accepts omitted optional service and message", () => {
  const result = validateContact({
    firstName: validPayload.firstName,
    businessName: validPayload.businessName,
    email: validPayload.email,
  });
  assert.ok(result.ok);
  if (!result.ok) return;
  assert.deepEqual(result.data, {
    firstName: validPayload.firstName,
    businessName: validPayload.businessName,
    email: validPayload.email,
    service: "",
    phone: "",
    message: "",
  });
});

test("accepts empty optional service and message", () => {
  const result = validateContact({
    ...validPayload,
    service: "",
    message: "   ",
  });
  assert.ok(result.ok);
  if (!result.ok) return;
  assert.equal(result.data.service, "");
  assert.equal(result.data.message, "");
});

test("rejects an unsupported service value", () => {
  const result = validateContact({ ...validPayload, service: "Window Cleaning" });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.ok(result.errors.some((e) => e.field === "service"));
});

test("accepts every known service option", () => {
  for (const service of CONTACT_SERVICE_OPTIONS) {
    const result = validateContact({ ...validPayload, service });
    assert.ok(result.ok, `expected "${service}" to be valid`);
  }
});

test("rejects an invalid email but accepts a valid one", () => {
  const invalid = validateContact({ ...validPayload, email: "not-an-email" });
  assert.equal(invalid.ok, false);
  if (invalid.ok) return;
  assert.ok(invalid.errors.some((e) => e.field === "email"));

  const valid = validateContact({ ...validPayload, email: "alex@maplestreet.com" });
  assert.ok(valid.ok);
});

test("rejects an email containing whitespace", () => {
  const result = validateContact({ ...validPayload, email: "al ex@maplestreet.com" });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.ok(result.errors.some((e) => e.field === "email"));
});

test("enforces firstName max length boundary (100 ok, 101 rejected)", () => {
  const ok = validateContact({ ...validPayload, firstName: "a".repeat(100) });
  assert.ok(ok.ok);

  const tooLong = validateContact({ ...validPayload, firstName: "a".repeat(101) });
  assert.equal(tooLong.ok, false);
  if (tooLong.ok) return;
  assert.ok(tooLong.errors.some((e) => e.field === "firstName"));
});

test("enforces businessName max length boundary (200 ok, 201 rejected)", () => {
  const ok = validateContact({ ...validPayload, businessName: "b".repeat(200) });
  assert.ok(ok.ok);

  const tooLong = validateContact({ ...validPayload, businessName: "b".repeat(201) });
  assert.equal(tooLong.ok, false);
  if (tooLong.ok) return;
  assert.ok(tooLong.errors.some((e) => e.field === "businessName"));
});

test("enforces email max length boundary (254 ok, 255 rejected)", () => {
  const domain = "example.com";
  const ok = validateContact({ ...validPayload, email: `${"a".repeat(242)}@${domain}` });
  assert.ok(ok.ok);

  const tooLong = validateContact({
    ...validPayload,
    email: `${"a".repeat(243)}@${domain}`,
  });
  assert.equal(tooLong.ok, false);
  if (tooLong.ok) return;
  assert.ok(tooLong.errors.some((e) => e.field === "email"));
});

test("enforces message max length boundary (5000 ok, 5001 rejected)", () => {
  const ok = validateContact({ ...validPayload, message: "m".repeat(5000) });
  assert.ok(ok.ok);

  const tooLong = validateContact({ ...validPayload, message: "m".repeat(5001) });
  assert.equal(tooLong.ok, false);
  if (tooLong.ok) return;
  assert.ok(tooLong.errors.some((e) => e.field === "message"));
});

test("phone is optional and omitted values pass", () => {
  const payload = { ...validPayload };
  delete (payload as { phone?: string }).phone;
  const result = validateContact(payload);
  assert.equal(result.ok, true);
});

test("phone accepts a valid domestic US format", () => {
  const result = validateContact({ ...validPayload, phone: "(555) 123-4567" });
  assert.equal(result.ok, true);
});

test("phone accepts a valid international format with a plus sign", () => {
  const result = validateContact({ ...validPayload, phone: "+44 20 7946 0958" });
  assert.equal(result.ok, true);
});

test("phone accepts a digits-only number with at least 7 digits", () => {
  const result = validateContact({ ...validPayload, phone: "5551234567" });
  assert.equal(result.ok, true);
});

test("phone rejects a digits-only number with fewer than 7 digits", () => {
  const result = validateContact({ ...validPayload, phone: "555123" });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.match(result.errors[0].message, /phone/i);
});

test("phone rejects a malformed number", () => {
  const result = validateContact({ ...validPayload, phone: "abc-def-ghij" });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.match(result.errors[0].message, /phone/i);
});

test("phone rejects values longer than 30 characters", () => {
  const result = validateContact({ ...validPayload, phone: "1".repeat(31) });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.match(result.errors[0].message, /phone/i);
});

test("phone rejects non-string values", () => {
  const result = validateContact({ ...validPayload, phone: 12345 as unknown as string });
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.match(result.errors[0].message, /phone/i);
});

test("phone trims whitespace before validating", () => {
  const result = validateContact({ ...validPayload, phone: "  (555) 123-4567  " });
  assert.equal(result.ok, true);
});
