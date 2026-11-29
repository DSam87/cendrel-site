export function FAQPreview() {
  return (
    <section 
      id="faq-preview" 
      className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10"
      aria-labelledby="faq-preview-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
          FAQ
        </p>
        <h2 
          id="faq-preview-heading" 
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl"
        >
          Frequently asked questions
        </h2>
        <p className="mt-4 text-base leading-7 text-[#55555c] max-w-2xl">
          Common questions about our services and how we help local businesses.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#d8d1c6] bg-white p-6">
            <h3 className="text-lg font-medium text-[#222225]">
              What services do you offer?
            </h3>
            <p className="mt-2 text-base leading-7 text-[#55555c]">
              We provide web development, Google Business Profile management, and local SEO services tailored for local businesses.
            </p>
          </div>

          <div className="rounded-2xl border border-[#d8d1c6] bg-white p-6">
            <h3 className="text-lg font-medium text-[#222225]">
              How long does a project take?
            </h3>
            <p className="mt-2 text-base leading-7 text-[#55555c]">
              Most projects are completed within 4-6 weeks, depending on complexity and requirements.
            </p>
          </div>

          <div className="rounded-2xl border border-[#d8d1c6] bg-white p-6">
            <h3 className="text-lg font-medium text-[#222225]">
              Do you work with local businesses?
            </h3>
            <p className="mt-2 text-base leading-7 text-[#55555c]">
              Yes, we specialize in helping local businesses establish a strong digital presence that attracts customers from their community.
            </p>
          </div>

          <div className="rounded-2xl border border-[#d8d1c6] bg-white p-6">
            <h3 className="text-lg font-medium text-[#222225]">
              How much do your services cost?
            </h3>
            <p className="mt-2 text-base leading-7 text-[#55555c]">
              Pricing varies based on project scope. We offer custom quotes after understanding your specific needs.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a 
            href="/faq" 
            className="inline-flex items-center text-sm font-medium text-[#6e2c2c] hover:opacity-70 transition"
          >
            View all FAQ &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}