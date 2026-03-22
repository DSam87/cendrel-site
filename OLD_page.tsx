export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#222225]">
    <header className="w-full border-b border-[#ddd6ca] bg-[#f8f6f1]/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex items-center justify-between py-4">
          <a
            href="#top"
            className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6e2c2c]"
          >
            Cendrel
          </a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#services" className="transition hover:opacity-70">
              Services
            </a>
            <a href="#about" className="transition hover:opacity-70">
              About
            </a>
            <a href="#contact" className="transition hover:opacity-70">
              Contact
            </a>
          </nav>

          <a
            href="mailto:sam@getcendrel.com"
            className="rounded-xl bg-[#222225] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            Book a Call
          </a>
        </div>

        <div className="flex gap-6 border-t border-[#e5ded2] py-3 text-sm md:hidden">
          <a href="#services" className="transition hover:opacity-70">
            Services
          </a>
          <a href="#about" className="transition hover:opacity-70">
            About
          </a>
          <a href="#contact" className="transition hover:opacity-70">
            Contact
          </a>
        </div>
      </div>
    </header>

      <section
  id="top"
  className="mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl items-center px-6 py-20 md:px-10 md:py-28"
>
  <div className="grid w-full gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
    <div className="max-w-4xl">
      <p className="mb-4 text-sm uppercase tracking-[0.24em] text-[#6e2c2c]">
        Premium Digital Operator
      </p>

      <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] md:text-7xl">
        We help brands look sharper, operate cleaner, and grow through digital presence.
      </h1>

      <p className="mt-8 max-w-2xl text-base leading-8 text-[#4b4b52] md:text-xl">
        Cendrel helps businesses and creators improve strategy, packaging,
        digital presence, content, and operations with a premium and structured
        approach.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <a
          href="mailto:sam@getcendrel.com"
          className="inline-flex items-center justify-center rounded-xl bg-[#222225] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          Book a Call
        </a>

        <a
          href="#services"
          className="inline-flex items-center justify-center rounded-xl border border-[#cfc6b8] px-6 py-3 text-sm font-medium text-[#222225] transition hover:bg-[#ece7dd]"
        >
          View Services
        </a>
      </div>
    </div>

    <div className="relative">
      <div className="rounded-[2rem] border border-[#d8d1c6] bg-white p-5 shadow-[0_30px_80px_rgba(34,34,37,0.08)]">
        <div className="rounded-[1.5rem] border border-[#e8e1d6] bg-[#f3efe8] p-6">
          <div className="flex items-center justify-between border-b border-[#ddd6ca] pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#6e2c2c]">
                Cendrel
              </p>
              <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#222225]">
                Brand Operating View
              </p>
            </div>

            <div className="rounded-full border border-[#d8d1c6] bg-white px-3 py-1 text-xs text-[#55555c]">
              Structured
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-white p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#6e2c2c]">
                Strategy
              </p>
              <p className="mt-2 text-sm leading-6 text-[#4b4b52]">
                Clear positioning, stronger messaging, and sharper content
                direction and online presence.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#6e2c2c]">
                Packaging
              </p>
              <p className="mt-2 text-sm leading-6 text-[#4b4b52]">
                Better presentation, stronger perception, and cleaner conversion
                paths.
              </p>
            </div>

            <div className="rounded-2xl bg-[#222225] p-4 text-white">
              <p className="text-xs uppercase tracking-[0.16em] text-[#cfc6b8]">
                Operations
              </p>
              <p className="mt-2 text-sm leading-6 text-[#e4e4e7]">
                Lean systems that support repeatable execution without adding
                noise.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 rounded-[1.5rem] border border-[#d8d1c6] bg-white/80 backdrop-blur lg:block" />
      <div className="absolute -right-5 -top-5 hidden h-20 w-20 rounded-full border border-[#d8d1c6] bg-[#6e2c2c]/10 lg:block" />
    </div>
  </div>
</section>

      <section
        id="services"
        className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            What we do
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h3 className="text-lg font-semibold">Content Strategy</h3>
                <p className="mt-3 text-sm leading-6 text-[#55555c]">
                  Clear positioning, content direction, and messaging that give your
                  brand a stronger foundation.
                </p>
            </div>

            <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h3 className="text-lg font-semibold">Content Packaging</h3>
                <p className="mt-3 text-sm leading-6 text-[#55555c]">
                  Titles, thumbnails, presentation, and visual framing designed to
                  improve clarity, attention, and conversion.
                </p>
            </div>

            <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h3 className="text-lg font-semibold">Operational Support</h3>
                <p className="mt-3 text-sm leading-6 text-[#55555c]">
                  Lean workflows and support systems that help content production run
                  with more consistency and less friction.
                </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-[#d8d1c6] px-6 py-20 md:px-10"
      >
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
              About
            </p>
            <h2 className="mt-4 text-2xl font-semibold md:text-3xl">
              A sharper, more operational approach to content.
            </h2>
          </div>

          <div>
            <p className="text-base leading-7 text-[#4b4b52]">
              Cendrel is built for brands that want a sharper presence and a more
              structured approach to growth. We focus on content strategy,
              packaging, positioning, and operational clarity so your content does
              not just look better — it works better.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-[#d8d1c6] bg-[#222225] px-6 py-20 text-white md:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#cfc6b8]">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Ready to build a sharper brand presence?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#d6d6db]">
            Reach out to discuss content strategy, packaging, or operational
            support for your brand.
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
    </main>
  );
}