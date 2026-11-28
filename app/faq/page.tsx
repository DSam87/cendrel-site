import { getPageMetadata } from "@/lib/metadata";

export const metadata = getPageMetadata(
  "FAQ | Cendrel Web Development, Google Business & Local SEO",
  "Frequently asked questions about Cendrel's web development, Google Business Profile management, and local SEO services for local businesses."
);

const faqs = [
  {
    q: "What services does Cendrel offer?",
    a: "We specialize in three core services: professional website development, Google Business Profile management, and local SEO. These services are designed to help local businesses grow their online presence and attract more customers.",
  },
  {
    q: "How long does a typical project take?",
    a: "A standard website takes 2-4 weeks. Google Business Profile management is ongoing. Local SEO typically shows results within 3-6 months.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes! Our primary focus is helping local and small businesses establish a stronger, more professional online presence.",
  },
  {
    q: "What is Google Business Profile management?",
    a: "Google Business Profile is a free tool that helps businesses manage their presence on Google Search and Maps. We optimize and manage your profile to increase visibility and attract more customers.",
  },
  {
    q: "How is local SEO different from regular SEO?",
    a: "Local SEO focuses on helping businesses appear in local search results, targeting customers in specific geographic areas. This is particularly important for businesses that serve local communities.",
  },
  {
    q: "How can I get started?",
    a: "Simply reach out via email at sam@getcendrel.com or use the contact form. We'll schedule a free consultation to discuss your needs.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
            FAQ
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#222225] md:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-6 text-lg leading-8 text-[#4b4b52]">
            Find answers to common questions about our services, process, and how
            we can help your business grow.
          </p>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="border-t border-[#d8d1c6] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-3xl space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-[#d8d1c6] bg-white p-6"
            >
              <h3 className="text-lg font-medium text-[#222225]">
                {faq.q}
              </h3>
              <p className="mt-2 text-base leading-7 text-[#55555c]">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#d8d1c6] bg-[#222225] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
            Still have questions?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-[#d6d6db]">
            Don&apos;t hesitate to reach out. We&apos;re happy to help.
          </p>
          <div className="mt-8">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-sm font-medium text-[#222225] transition hover:opacity-90"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
