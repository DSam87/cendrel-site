import { getPageMetadata } from "@/lib/metadata";

export const metadata = getPageMetadata(
  "Contact Cendrel | Web Development, Google Business & Local SEO",
  "Get in touch with Cendrel to discuss website development, Google Business Profile management, or local SEO strategies for your business."
);

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
            Contact
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#222225] md:text-5xl">
            Get in touch
          </h1>
          <p className="mt-6 text-lg leading-8 text-[#4b4b52]">
            Ready to improve your online presence? Reach out to discuss website
            development, Google Business management, or local SEO strategies for
            your business.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-3">
          <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7">
            <h3 className="text-lg font-semibold text-[#222225]">Email</h3>
            <p className="mt-2 text-base leading-7 text-[#55555c]">
              <a href="mailto:sam@getcendrel.com" className="text-[#6e2c2c] hover:underline">
                sam@getcendrel.com
              </a>
            </p>
          </div>
          <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7">
            <h3 className="text-lg font-semibold text-[#222225]">Response Time</h3>
            <p className="mt-2 text-base leading-7 text-[#55555c]">
              We typically respond within 24 hours on business days.
            </p>
          </div>
          <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7">
            <h3 className="text-lg font-semibold text-[#222225]">Services</h3>
            <p className="mt-2 text-base leading-7 text-[#55555c]">
              Web Development, Google Business Profile, Local SEO
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#d8d1c6] bg-[#222225] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
            Let&apos;s start a conversation
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-[#d6d6db]">
            Send us a message and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="mt-8">
            <a
              href="mailto:sam@getcendrel.com"
              className="inline-flex items-center justify-center rounded-xl bg-[#222225] px-8 py-4 text-base font-medium text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#6e2c2c] focus-visible:outline-offset-2"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
