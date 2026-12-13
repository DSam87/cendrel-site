"use client";

import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { site } from "@/lib/site";
import { CONTACT_SERVICE_OPTIONS, validateContact } from "@/lib/contact";
import type { ContactPayload } from "@/lib/contact";
import { TurnstileWidget, type TurnstileHandle } from "./TurnstileWidget";
import { ArrowRight, Check, Mail } from "./icons";

// Maps the `service` query parameter emitted by the pricing CTAs to the
// corresponding contact-form service option. Unsupported values fall back to
// the default (empty) selection.
const SERVICE_BY_PARAM: Record<string, string> = {
  website: "Web Development",
  maintenance: "Website Maintenance",
};

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

type FormState = {
  firstName: string;
  businessName: string;
  email: string;
  phone: string;
  message: string;
};

const initial: FormState = {
  firstName: "",
  businessName: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  // `useSearchParams()` returns a Promise when the app is statically exported,
  // which requires a Suspense boundary. The fallback renders the form at its
  // initial state (no service selected) until the params resolve.
  return (
    <Suspense
      fallback={
        <ContactFormBody service="" onServiceChange={() => {}} />
      }
    >
      <ContactFormService />
    </Suspense>
  );
}

function ContactFormService() {
  // `useSearchParams()` returns a Promise when the app is statically exported,
  // which is why `ContactForm` wraps this in a Suspense boundary. In production
  // it resolves synchronously, so the initializer below seeds the correct
  // service from the URL on mount.
  const searchParams = useSearchParams();
  // `getAll` returns every `service` param. A single supported value maps to
  // the matching option; missing, unsupported, or duplicated params leave the
  // selection empty.
  const serviceParams = searchParams?.getAll("service") ?? [];
  const raw = serviceParams.length === 1 ? serviceParams[0] : "";
  const urlService =
    raw && Object.hasOwn(SERVICE_BY_PARAM, raw) ? SERVICE_BY_PARAM[raw] : "";

  // Own the service selection so it can be seeded from the URL and then edited
  // by the user without either resetting the other.
  const [service, setService] = useState(() => urlService);
  return <ContactFormBody service={service} onServiceChange={setService} />;
}

function ContactFormBody({
  service,
  onServiceChange,
}: {
  service: string;
  onServiceChange: (service: string) => void;
}) {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  // Track which fields are invalid so `aria-invalid` and the error region are
  // associated per-field rather than applied to every field at once.
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const turnstileRef = useRef<TurnstileHandle>(null);
  const [challengeReady, setChallengeReady] = useState(false);
  const submitting = useRef(false);

  const update = (key: keyof FormState) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    // Clear this field's validation error as soon as the user edits it.
    setFieldErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Guard against a second submission while a request is already in flight.
    if (submitting.current) return;

    const payload: ContactPayload = {
      firstName: form.firstName.trim(),
      businessName: form.businessName.trim(),
      email: form.email.trim(),
      service: service.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };

    // Validate against the shared contract so the client and /api/contact
    // cannot diverge. Errors are surfaced per-field via `fieldErrors`.
    const validation = validateContact(payload);
    if (!validation.ok) {
      setFieldErrors(Object.fromEntries(validation.errors.map((e) => [e.field, true])));
      setError(validation.errors.map((e) => e.message).join(" "));
      return;
    }

    setFieldErrors({});
    const challenge = turnstileRef.current;
    const turnstileToken = challenge?.getToken();
    if (!turnstileToken) {
      setError(
        TURNSTILE_SITE_KEY
          ? "Complete the security check before sending your request."
          : "The contact form is unavailable. Please try again later.",
      );
      return;
    }

    submitting.current = true;
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...validation.data, turnstileToken }),
      });

      const data = await response.json().catch(() => null);
      if (response.ok) {
        setStatus("success");
        setForm(initial);
        setChallengeReady(false);
        return;
      }
      // Backend validation (400), provider (502) or config (500) failures.
      const message =
        (data && typeof data.error === "string" && data.error) ||
        "Something went wrong. Please try again in a moment.";
      setError(message);
      setStatus("idle");
      challenge?.reset();
    } catch {
      setError("Unable to reach our servers. Please check your connection and try again.");
      setStatus("idle");
      challenge?.reset();
    } finally {
      submitting.current = false;
    }
  };

  const fieldInvalid = (key: keyof FormState) => fieldErrors[key] === true;

  if (status === "success") {
    return (
      <div className="glass flex flex-col items-center justify-center rounded-[1.75rem] px-8 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-off-white/10 ring-1 ring-silver/25">
          <Check className="h-6 w-6 text-off-white" />
        </span>
        <h3 className="heading-display mt-6 text-2xl text-white md:text-3xl">Message sent.</h3>
        <p className="mt-3 max-w-sm text-silver-soft leading-relaxed">
          Thanks — your consultation request has been sent. We&apos;ll be in touch within one business day. If you
          prefer email, write to us directly at{" "}
          <a href={`mailto:${site.email}`} className="text-white underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-underline mt-6 text-sm font-semibold text-off-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[1.75rem] p-6 md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-2 block text-sm font-semibold text-off-white">
            First name <span aria-hidden="true" className="text-silver">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            aria-invalid={fieldInvalid("firstName")}
            aria-describedby={fieldInvalid("firstName") ? "form-error" : undefined}
            autoComplete="given-name"
            placeholder="Alex"
            className="field"
            value={form.firstName}
            onChange={update("firstName")}
          />
        </div>
        <div>
          <label htmlFor="businessName" className="mb-2 block text-sm font-semibold text-off-white">
            Business name <span aria-hidden="true" className="text-silver">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            aria-invalid={fieldInvalid("businessName")}
            aria-describedby={fieldInvalid("businessName") ? "form-error" : undefined}
            autoComplete="organization"
            placeholder="Maple Street Café"
            className="field"
            value={form.businessName}
            onChange={update("businessName")}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-off-white">
            Email <span aria-hidden="true" className="text-silver">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            aria-invalid={fieldInvalid("email")}
            aria-describedby={fieldInvalid("email") ? "form-error" : undefined}
            autoComplete="email"
            placeholder="you@business.com"
            className="field"
            value={form.email}
            onChange={update("email")}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-off-white">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            aria-invalid={fieldInvalid("phone")}
            aria-describedby={fieldInvalid("phone") ? "form-error" : undefined}
            autoComplete="tel"
            maxLength={30}
            placeholder="(555) 123-4567"
            className="field"
            value={form.phone}
            onChange={update("phone")}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className="mb-2 block text-sm font-semibold text-off-white">
            I&apos;m interested in
          </label>
          <select
            id="service"
            name="service"
            className="field"
            value={service}
            onChange={(event) => onServiceChange(event.target.value)}
          >
            <option value="">Select a service…</option>
            {CONTACT_SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-off-white">
            What are you looking to achieve?
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us a little about your business and what you want your presence to do for you…"
            className="field resize-y"
            value={form.message}
            onChange={update("message")}
          />
        </div>
      </div>

      {TURNSTILE_SITE_KEY ? (
        <div className="mt-6 space-y-2">
          <TurnstileWidget
            siteKey={TURNSTILE_SITE_KEY}
            action="contact"
            onReadyChange={setChallengeReady}
            handleRef={turnstileRef}
          />
        </div>
      ) : (
        <p role="alert" className="mt-6 text-sm font-medium text-red-400">
          The contact form is unavailable. Please try again later.
        </p>
      )}

      {error && (
        <p
          id="form-error"
          role="alert"
          className="mt-4 text-sm font-medium text-red-400"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading" || !challengeReady}
        className="btn btn-primary mt-7 w-full justify-center sm:w-auto disabled:opacity-60"
      >
        <Mail className="h-4.5 w-4.5" />
        {status === "loading" ? "Sending..." : "Send consultation request"}
        <ArrowRight className="h-4.5 w-4.5" />
      </button>
      <p className="mt-4 text-xs leading-relaxed text-silver/70">
        No spam, no obligation. Your request goes straight to our team and we&apos;ll reply within one business day.
      </p>
    </form>
  );
}
