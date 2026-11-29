import React from 'react';

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="border-t border-[#334155]/30 bg-[#18212F] px-6 py-20 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            Digital Growth Services
          </h2>
          <p className="mt-6 text-base leading-7 text-[#C6C6D0]">
            We provide comprehensive digital solutions designed to help your local business thrive online.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {/* Web Development Card */}
          <div className="group rounded-3xl border border-[#334155]/30 bg-[#18212F] p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#94A3B8]/30 hover:shadow-[0_10px_20px_rgba(148,163,184,0.05)]">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#94A3B8]/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Web Development</h3>
            <p className="mt-4 text-base leading-6 text-[#C6C6D0]">
              Custom websites designed to build trust, improve user experience, and convert visitors into customers. Clean, responsive, and built with modern technologies.
            </p>
            <div className="mt-6">
              <a href="#" className="inline-flex items-center text-sm font-medium text-[#94A3B8] transition hover:text-white">
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Google Business Profile Card */}
          <div className="group rounded-3xl border border-[#334155]/30 bg-[#18212F] p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#94A3B8]/30 hover:shadow-[0_10px_20px_rgba(148,163,184,0.05)]">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#94A3B8]/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 10.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
                <path d="M18 14a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6z" />
                <path d="M12 17v-5" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Google Business Profile</h3>
            <p className="mt-4 text-base leading-6 text-[#C6C6D0]">
              Optimize your Google presence with comprehensive business profile management. Improve visibility, attract more customers, and build trust through accurate information.
            </p>
            <div className="mt-6">
              <a href="#" className="inline-flex items-center text-sm font-medium text-[#94A3B8] transition hover:text-white">
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Local SEO Card */}
          <div className="group rounded-3xl border border-[#334155]/30 bg-[#18212F] p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#94A3B8]/30 hover:shadow-[0_10px_20px_rgba(148,163,184,0.05)]">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#94A3B8]/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#94A3B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2.69l5.66 5.66a4 4 0 0 1 1.1 5.87l-1.3 1.3a4 4 0 0 1-5.87 1.1L12 17.31l-5.66-5.66a4 4 0 0 1-1.1-5.87l1.3-1.3a4 4 0 0 1 5.87-1.1L12 2.69z" />
                <path d="M12 17.31l5.66-5.66a4 4 0 0 1 1.1-5.87l-1.3-1.3a4 4 0 0 1 5.87-1.1L12 17.31z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Local SEO</h3>
            <p className="mt-4 text-base leading-6 text-[#C6C6D0]">
              Target local customers with our strategic SEO approach. Increase visibility, attract qualified traffic, and grow your business organically in your community.
            </p>
            <div className="mt-6">
              <a href="#" className="inline-flex items-center text-sm font-medium text-[#94A3B8] transition hover:text-white">
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-1 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;