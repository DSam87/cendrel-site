// Shared contact payload shape and server-side validation for the contact form.
//
// Intentionally free of any browser or Next.js runtime APIs so the same
// validation can run in the client form, a future API route, and Node-based
// unit tests.

/**
 * The service options rendered by the contact form.
 *
 * Single source of truth shared between the form and the validator so the two
 * can never diverge.
 */
export const CONTACT_SERVICE_OPTIONS = [
  "Web Development",
  "Website Maintenance",
  "Google Business Profile Management",
  "Local SEO",
  "Something else",
] as const;

export type ContactService = (typeof CONTACT_SERVICE_OPTIONS)[number];

/** The five fields collected by the contact form. */
export interface ContactPayload {
  firstName: string;
  businessName: string;
  email: string;
  service: string;
  phone: string;
  message: string;
}

/** A single structured validation error tied to a field. */
export interface ContactValidationError {
  field: keyof ContactPayload | "form";
  message: string;
}

/** Result of {@link validateContact}. */
export type ValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: ContactValidationError[] };

/** Maximum character lengths per field. */
const MAX_LENGTHS: Record<`${keyof ContactPayload}`, number> = {
  firstName: 100,
  businessName: 200,
  email: 254,
  service: 0, // validated against the option list instead of a length cap
  message: 5000,
  phone: 30,
};

/** Required fields that must be non-empty after trimming. */
const REQUIRED_FIELDS: (keyof ContactPayload)[] = ["firstName", "businessName", "email"];

/** Reasonable, browser-independent email format check. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Accepts common domestic and international phone numbers: an optional leading
// "+", digits, and common separators (space, dash, parentheses, dot). Requires
// at least 7 digits so clearly invalid values are rejected, and does not
// enforce any single country's format.
const PHONE_RE = /^(?=(?:\D*\d){7,}\D*)[0-9+\s().\-]+$/;

const FIELD_LABELS: Record<keyof ContactPayload, string> = {
  firstName: "First name",
  businessName: "Business name",
  email: "Email",
  service: "Service",
  phone: "Phone",
  message: "Message",
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Validate a required string field: must be a string, non-empty after trim,
 * and within the max length. Returns the trimmed value, or "" when invalid.
 */
function requireString(
  field: keyof ContactPayload,
  value: unknown,
  errors: ContactValidationError[],
): string {
  if (typeof value !== "string") {
    errors.push({
      field,
      message:
        value === undefined || value === null
          ? `${FIELD_LABELS[field]} is required.`
          : `${FIELD_LABELS[field]} must be text.`,
    });
    return "";
  }

  const trimmed = value.trim();
  if (trimmed.length === 0) {
    errors.push({ field, message: `${FIELD_LABELS[field]} is required.` });
    return "";
  }

  if (trimmed.length > MAX_LENGTHS[field]) {
    errors.push({
      field,
      message: `${FIELD_LABELS[field]} must be ${MAX_LENGTHS[field]} characters or fewer.`,
    });
    return "";
  }

  return trimmed;
}

/**
 * Validate an unknown contact payload.
 *
 * Returns normalized data on success, or a structured list of errors on
 * failure. Required fields (firstName, businessName, email) must be present,
 * non-empty after trimming, correctly typed, and within their max length.
 * Optional fields (service, phone, message) may be omitted or empty; when
 * provided, service must match a known option, phone must be a valid domestic
 * or international number within its length cap, and message must be within its
 * length cap.
 */
export function validateContact(input: unknown): ValidationResult {
  const errors: ContactValidationError[] = [];

  if (!isPlainObject(input)) {
    return {
      ok: false,
      errors: [{ field: "form", message: "Contact payload must be a plain object." }],
    };
  }

  const firstName = requireString("firstName", input.firstName, errors);
  const businessName = requireString("businessName", input.businessName, errors);
  const email = requireString("email", input.email, errors);

  // Optional service: allowed to be empty/omitted, but must match a known
  // option when provided.
  let service = "";
  if (typeof input.service === "string") {
    const trimmed = input.service.trim();
    if (
      trimmed.length > 0 &&
      !CONTACT_SERVICE_OPTIONS.includes(trimmed as ContactService)
    ) {
      errors.push({
        field: "service",
        message: "Please select one of the available services.",
      });
    }
    service = trimmed;
  } else if (input.service !== undefined) {
    errors.push({ field: "service", message: `${FIELD_LABELS["service"]} must be text.` });
  }

  // Optional message: allowed to be empty/omitted, length-capped when present.
  let message = "";
  if (typeof input.message === "string") {
    const trimmed = input.message.trim();
    if (trimmed.length > MAX_LENGTHS.message) {
      errors.push({
        field: "message",
        message: `Message must be ${MAX_LENGTHS.message} characters or fewer.`,
      });
    }
    message = trimmed;
  } else if (input.message !== undefined) {
    errors.push({ field: "message", message: `${FIELD_LABELS["message"]} must be text.` });
  }

  // Optional phone: allowed to be empty/omitted; when present it is trimmed and
  // validated against common domestic and international formats.
  let phone = "";
  if (typeof input.phone === "string") {
    const trimmed = input.phone.trim();
    if (trimmed.length > MAX_LENGTHS.phone) {
      errors.push({
        field: "phone",
        message: `Phone must be ${MAX_LENGTHS.phone} characters or fewer.`,
      });
    }
    if (trimmed.length > 0 && !PHONE_RE.test(trimmed)) {
      errors.push({
        field: "phone",
        message: "Please enter a valid phone number.",
      });
    }
    phone = trimmed;
  } else if (input.phone !== undefined) {
    errors.push({ field: "phone", message: `${FIELD_LABELS["phone"]} must be text.` });
  }

  // Only check format when a non-empty email was supplied.
  if (email !== "" && !EMAIL_RE.test(email)) {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { firstName, businessName, email, service, phone, message },
  };
}

// Re-export the required-field list for callers/tests that want it.
export { REQUIRED_FIELDS };