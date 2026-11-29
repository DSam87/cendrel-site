export function WhyCendrel() {
  return (
    <section 
      id="why-cendrel" 
      className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10"
      aria-labelledby="why-cendrel-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
          Why Cendrel
        </p>
        <h2 
          id="why-cendrel-heading" 
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl"
        >
          Trusted by local businesses
        </h2>
        <p className="mt-4 text-base leading-7 text-[#55555c] max-w-2xl">
          We&apos;ve helped hundreds of local businesses establish a strong digital presence that drives results.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="mb-4 rounded-2xl bg-[#f3efe8] p-3 w-fit">
              <svg 
                className="w-8 h-8 text-[#6e2c2c]" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[#222225]">
              Professional Results
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#55555c]">
              Our websites and services are designed to build trust and convert visitors into customers.
            </p>
          </div>

          <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="mb-4 rounded-2xl bg-[#f3efe8] p-3 w-fit">
              <svg 
                className="w-8 h-8 text-[#6e2c2c]" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[#222225]">
              Local Focus
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#55555c]">
              We specialize in helping local businesses dominate their geographic markets online.
            </p>
          </div>

          <div className="rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="mb-4 rounded-2xl bg-[#f3efe8] p-3 w-fit">
              <svg 
                className="w-8 h-8 text-[#6e2c2c]" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[#222225]">
              Security & Trust
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#55555c]">
              Your business information and online presence are protected with industry best practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}