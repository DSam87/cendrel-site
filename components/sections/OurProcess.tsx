export function OurProcess() {
  return (
    <section 
      id="process" 
      className="border-t border-[#d8d1c6] bg-white px-6 py-20 md:px-10"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
          Our Process
        </p>
        <h2 
          id="process-heading" 
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl"
        >
          How we help local businesses grow
        </h2>
        <p className="mt-4 text-base leading-7 text-[#55555c] max-w-2xl">
          Our proven approach ensures your business gets the digital presence it deserves.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div className="relative">
            {/* Process step number */}
            <div className="absolute -top-4 left-0 w-8 h-8 rounded-full bg-[#6e2c2c] flex items-center justify-center text-white font-bold text-sm">
              1
            </div>
            <div className="pt-4 pl-12">
              <h3 className="text-lg font-semibold text-[#222225]">
                Discovery & Strategy
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#55555c]">
                We understand your business goals, target audience, and competitive landscape to create a tailored digital strategy.
              </p>
            </div>
          </div>

          <div className="relative">
            {/* Process step number */}
            <div className="absolute -top-4 left-0 w-8 h-8 rounded-full bg-[#6e2c2c] flex items-center justify-center text-white font-bold text-sm">
              2
            </div>
            <div className="pt-4 pl-12">
              <h3 className="text-lg font-semibold text-[#222225]">
                Design & Development
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#55555c]">
                Our team creates a professional, responsive website and implements Google Business Profile optimization.
              </p>
            </div>
          </div>

          <div className="relative">
            {/* Process step number */}
            <div className="absolute -top-4 left-0 w-8 h-8 rounded-full bg-[#6e2c2c] flex items-center justify-center text-white font-bold text-sm">
              3
            </div>
            <div className="pt-4 pl-12">
              <h3 className="text-lg font-semibold text-[#222225]">
                Launch & Optimize
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#55555c]">
                We launch your website, implement local SEO strategies, and provide ongoing support to ensure continued growth.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a 
            href="#contact" 
            className="inline-flex items-center text-sm font-medium text-[#6e2c2c] hover:opacity-70 transition"
          >
            Ready to get started? &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}