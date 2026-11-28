export function CTA() {
  return (
    <section
      className="border-t border-[#d8d1c6] px-6 py-20 md:px-10"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#d8d1c6] bg-[#222225] px-8 py-16 text-center md:px-16 md:py-20">
        <p className="text-sm uppercase tracking-[0.2em] text-[#cfc6b8]">
          Get Started
        </p>
        <h2
          id="cta-heading"
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl"
        >
          Ready to grow your local presence?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-[#d6d6db]">
          Reach out to discuss website development, Google Business management,
          or local SEO strategies tailored to your business goals.
        </p>
        <div className="mt-8 flex flex-col gap-4 justify-center sm:flex-row">
          <a
            href="mailto:sam@getcendrel.com"
            className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-sm font-medium text-[#222225] transition hover:opacity-90"
          >
            Book a Call
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-xl border border-[#3a3a3e] px-8 py-3 text-sm font-medium text-white transition hover:bg-white/5"
          >
            View Services
          </a>
        </div>
      </div>
    </section>
  );
}
