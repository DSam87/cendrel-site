import React from 'react';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="border-t border-[#334155]/30 bg-[#111722] px-6 py-20 md:px-10"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#94A3B8]">
            About
          </p>
          <h2 className="mt-4 text-2xl font-semibold md:text-3xl">
            A sharper approach to digital growth.
          </h2>
        </div>

        <div>
          <p className="text-base leading-7 text-[#C6C6D0]">
            Cendrel is built for local businesses that want stronger digital presence and more meaningful growth. We focus on web development, Google Business Profile management, and local SEO so your business looks more professional, more credible, and easier to find online.
          </p>
          <p className="mt-6 text-base leading-7 text-[#C6C6D0]">
            Our approach combines technical expertise with strategic thinking to create lasting digital impact that drives real results for your business.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;