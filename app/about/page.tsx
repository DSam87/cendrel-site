import { getPageMetadata } from "@/lib/metadata";

export const metadata = getPageMetadata(
  "About Cendrel | Web Development, Google Business & Local SEO",
  "Learn about Cendrel — a digital agency focused on helping local businesses grow through professional web development, Google Business Profile management, and local SEO."
);

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
            About Us
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#222225] md:text-5xl">
            We help local businesses grow online.
          </h1>
          <p className="mt-6 text-lg leading-8 text-[#4b4b52]">
            Cendrel is a digital services company built for local businesses that
            want to dominate their area online. We focus on high-quality web
            development, Google Business Profile optimization, and Local SEO to
            ensure your business looks professional, stays credible, and is easily
            discovered by your community.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl">
            Our values
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold text-[#222225]">Quality First</h3>
              <p className="mt-2 text-base leading-7 text-[#55555c]">
                Every project is built to the highest standards, ensuring your
                business looks its best online.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#222225]">Local Focus</h3>
              <p className="mt-2 text-base leading-7 text-[#55555c]">
                We understand the unique challenges local businesses face and
                tailor our strategies accordingly.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#222225]">Results Driven</h3>
              <p className="mt-2 text-base leading-7 text-[#55555c]">
                We measure success by the real impact our work has on your
                business growth and visibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#d8d1c6] bg-[#222225] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-[#d6d6db]">
            Ready to take your business to the next level? Let&apos;s start a conversation.
          </p>
          <div className="mt-8">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#222225] px-8 py-4 text-base font-medium text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#6e2c2c] focus-visible:outline-offset-2"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
