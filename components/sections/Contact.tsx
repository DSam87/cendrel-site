export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[#d8d1c6] bg-[#222225] px-6 py-20 text-white md:px-10"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[#cfc6b8]">
          Contact
        </p>
        <h2
          id="contact-heading"
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl"
        >
          Ready to improve your online presence?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[#d6d6db]">
          Reach out to discuss website development, Google Business management,
          or local SEO strategies for your business.
        </p>

        <div className="mt-8">
          <a
            href="mailto:sam@getcendrel.com"
            className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-medium text-[#222225] transition hover:opacity-90"
          >
            sam@getcendrel.com
          </a>
        </div>
      </div>
    </section>
  );
}
