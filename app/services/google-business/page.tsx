import { getPageMetadata } from "@/lib/metadata";
import { GoogleBusinessIcon } from "@/components/icons/GoogleBusiness";

export const metadata = getPageMetadata(
  "Google Business Profile Management | Cendrel",
  "Expert Google Business Profile management to boost your local visibility, credibility, and customer engagement."
);

const features = [
  "Profile optimization and setup",
  "Regular business updates and posts",
  "Review management and response strategy",
  "Photo and content optimization",
  "Performance tracking and reporting",
  "Local search visibility improvements",
];

const faqs = [
  {
    q: "What is Google Business Profile?",
    a: "Google Business Profile is a free tool that helps businesses manage their online presence across Google Search and Google Maps.",
  },
  {
    q: "How often do you update my profile?",
    a: "We provide regular updates and posts to keep your profile fresh and engaging for potential customers.",
  },
];

export default function GoogleBusinessPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
              Service
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#222225] md:text-5xl">
              Google Business Profile
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#4b4b52]">
              Expert profile management that increases your visibility, builds
              trust, and helps more customers find and choose your business.
            </p>
            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#222225] px-8 py-4 text-base font-medium text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#6e2c2c] focus-visible:outline-offset-2"
              >
                Get Started
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="rounded-3xl border border-[#d8d1c6] bg-white p-8 shadow-[0_30px_80px_rgba(34,34,37,0.08)]">
              <div className="rounded-2xl bg-[#f3efe8] p-6 w-64">
                <GoogleBusinessIcon className="w-12 h-12 text-[#6e2c2c]" />
                <p className="mt-4 text-sm font-semibold text-[#222225]">
                  Visibility
                </p>
                <p className="mt-1 text-sm text-[#55555c]">
                  Expert GBP management for local growth
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl">
            What&apos;s included
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <svg
                  className="mt-1 w-5 h-5 text-[#6e2c2c] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-base text-[#4b4b52]">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#d8d1c6] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-10 space-y-6">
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
        </div>
      </section>

      <section className="border-t border-[#d8d1c6] bg-[#222225] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-[#d6d6db]">
            Let&apos;s discuss how Google Business Profile can help your business grow.
          </p>
          <div className="mt-8">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#222225] px-8 py-4 text-base font-medium text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#6e2c2c] focus-visible:outline-offset-2"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
