// POST /api/contact
//
// Next.js route handler for the contact form. It performs the HTTP-layer
// checks (method, content type, body size, JSON parsing) and then delegates
// validation and sending to the testable core in lib/contact-route.ts.
//
// Only POST is supported; other methods are rejected by Next.js with 405.

import { NextRequest, NextResponse } from "next/server";
import { MAX_BODY_BYTES, processContactSubmission } from "@/lib/contact-route";

/**
 * Read the request body as text while enforcing a hard byte limit.
 *
 * Throws when the body exceeds `limit` bytes so the caller can answer 413
 * before buffering anything larger. Never called for bodies over the limit
 * in full.
 */
async function readLimitedBody(
  request: NextRequest,
  limit: number,
): Promise<string> {
  const stream = request.body;
  if (!stream) {
    return "";
  }

  const reader = stream.getReader();
  const decoder = new TextDecoder();
  const chunks: string[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    total += value.length;
    if (total > limit) {
      await reader.cancel();
      throw new RangeError("Request body exceeds the maximum allowed size.");
    }

    chunks.push(decoder.decode(value, { stream: true }));
  }
  chunks.push(decoder.decode());
  return chunks.join("");
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  // 1. Enforce the content type. The client must send JSON.
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  // 2. Read the body with a hard size cap.
  let rawBody: string;
  try {
    rawBody = await readLimitedBody(request, MAX_BODY_BYTES);
  } catch {
    return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  }

  // 3. Parse JSON. Reject malformed bodies before validation.
  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  // 4. Validate + send via the testable core, verifying the Turnstile bot check
  //    first (fails closed on a missing/invalid token).
  const result = await processContactSubmission({
    body: parsedBody,
    config: {
      apiKey: process.env.RESEND_API_KEY ?? "",
      from: process.env.CONTACT_FROM_EMAIL ?? "",
      to: process.env.CONTACT_EMAIL ?? "",
      turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY ?? "",
    },
    turnstile: {
      isProduction: process.env.NODE_ENV === "production",
      siteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    },
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status });
  }

  return NextResponse.json({ id: result.id }, { status: 200 });
}
