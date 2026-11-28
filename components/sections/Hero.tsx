export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl items-center px-6 py-20 md:px-10 md:py-28"
      aria-labelledby="hero-heading"
    >
      <div className="grid w-full gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        {/* Left: Copy */}
        <div className="max-w-4xl">
          <p className="mb-4 text-sm uppercase tracking-[0.24em] text-[#6e2c2c]">
            Web Development & Local SEO
          </p>

          <h1
            id="hero-heading"
            className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-[#222225] md:text-7xl"
          >
            We help local businesses grow through websites and search visibility.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#4b4b52] md:text-xl">
            Cendrel helps local businesses establish a premium digital presence
            through custom website development and expert Google Business Profile
            management.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:sam@getcendrel.com"
              className="inline-flex items-center justify-center rounded-xl bg-[#222225] px-8 py-4 text-base font-medium text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#6e2c2c] focus-visible:outline-offset-2"
            >
              Book a Call
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-xl border border-[#cfc6b8] px-8 py-4 text-base font-medium text-[#222225] transition hover:bg-[#ece7dd] focus-visible:outline-2 focus-visible:outline-[#6e2c2c] focus-visible:outline-offset-2"
            >
              View Services
            </a>
          </div>
        </div>

        {/* Right: Service Overview Card */}
        <div className="relative">
          <div className="rounded-[2rem] border border-[#d8d1c6] bg-white p-5 shadow-[0_30px_80px_rgba(34,34,37,0.08)]">
            <div className="rounded-[1.5rem] border border-[#e8e1d6] bg-[#f3efe8] p-6">
              <div className="flex items-center justify-between border-b border-[#ddd6ca] pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#6e2c2c]">
                    Cendrel
                  </p>
                  <p className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#222225]">
                    Service Overview
                  </p>
                </div>
                <div className="rounded-full border border-[#d8d1c6] bg-white px-3 py-1 text-xs text-[#55555c]">
                  Focused
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#6e2c2c]">
                    Web Development
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#4b4b52]">
                    High-performance, credible websites that turn local visitors
                    into customers.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#6e2c2c]">
                    Google Business
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#4b4b52]">
                    Expert profile management to increase your visibility, trust,
                    and local search rankings.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#222225] p-4 text-white">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#cfc6b8]">
                    Local SEO
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#e4e4e7]">
                    Strategic optimization to ensure your business is found first
                    by customers in your area.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 rounded-[1.5rem] border border-[#d8d1c6] bg-white/80 backdrop-blur lg:block" />
          <div className="absolute -right-5 -top-5 hidden h-20 w-20 rounded-full border border-[#d8d1c6] bg-[#6e2c2c]/10 lg:block" />
        </div>
      </div>
    </section>
  );
}
