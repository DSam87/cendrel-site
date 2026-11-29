import React from 'react';

const TestimonialsSection = () => {
  return (
    <section
      id="testimonials"
      className="border-t border-[#334155]/30 bg-[#18212F] px-6 py-20 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            Trusted by Local Businesses
          </h2>
          <p className="mt-6 text-base leading-7 text-[#C6C6D0]">
            Hear what our clients say about working with Cendrel.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Testimonial 1 */}
          <div className="rounded-3xl border border-[#334155]/30 bg-[#111722] p-8">
            <div className="flex items-center mb-6">
              <div className="h-12 w-12 rounded-full bg-[#94A3B8]/10 flex items-center justify-center">
                <span className="text-[#94A3B8] font-semibold">JD</span>
              </div>
              <div className="ml-4">
                <h4 className="font-semibold">John Davis</h4>
                <p className="text-sm text-[#94A3B8]">Owner, Downtown Bakery</p>
              </div>
            </div>
            <p className="text-base leading-7 text-[#C6C6D0]">
              "Working with Cendrel transformed our online presence. Our Google Business Profile now ranks at the top of local searches, and we've seen a 40% increase in foot traffic."
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="rounded-3xl border border-[#334155]/30 bg-[#111722] p-8">
            <div className="flex items-center mb-6">
              <div className="h-12 w-12 rounded-full bg-[#94A3B8]/10 flex items-center justify-center">
                <span className="text-[#94A3B8] font-semibold">SM</span>
              </div>
              <div className="ml-4">
                <h4 className="font-semibold">Sarah Miller</h4>
                <p className="text-sm text-[#94A3B8]">Manager, Green Thumb Nursery</p>
              </div>
            </div>
            <p className="text-base leading-7 text-[#C6C6D0]">
              "The local SEO strategy implemented by Cendrel helped us increase our online visibility significantly. We're now ranking for keywords that were previously out of reach."
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="rounded-3xl border border-[#334155]/30 bg-[#111722] p-8">
            <div className="flex items-center mb-6">
              <div className="h-12 w-12 rounded-full bg-[#94A3B8]/10 flex items-center justify-center">
                <span className="text-[#94A3B8] font-semibold">MR</span>
              </div>
              <div className="ml-4">
                <h4 className="font-semibold">Michael Roberts</h4>
                <p className="text-sm text-[#94A3B8]">Founder, Urban Fitness Studio</p>
              </div>
            </div>
            <p className="text-base leading-7 text-[#C6C6D0]">
              "Our new website built by Cendrel is not only beautiful but also converts better than our old one. The attention to detail and user experience made all the difference."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;