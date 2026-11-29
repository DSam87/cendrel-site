import React from 'react';

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="border-t border-[#334155]/30 bg-[#111722] px-6 py-20 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-[#94A3B8]">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Ready to grow your business?
          </h2>
          <p className="mt-6 text-base leading-7 text-[#C6C6D0]">
            Let's discuss how we can help you get found, build trust, and grow your business with our premium digital growth services.
          </p>
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <div className="rounded-3xl border border-[#334155]/30 bg-[#18212F] p-8 md:p-12">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#F8FAFC] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full rounded-xl border border-[#334155]/30 bg-[#111722] px-4 py-3 text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#94A3B8] focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#F8FAFC] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-xl border border-[#334155]/30 bg-[#111722] px-4 py-3 text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#94A3B8] focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#F8FAFC] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-xl border border-[#334155]/30 bg-[#111722] px-4 py-3 text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#94A3B8] focus:border-transparent"
                  placeholder="Tell us about your business and goals..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#F8FAFC] px-6 py-3 text-sm font-medium text-[#111722] transition hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <p className="text-base text-[#C6C6D0]">
              Or reach out directly at{' '}
              <a href="mailto:hello@getcendrel.com" className="text-[#94A3B8] hover:text-white transition">
                hello@getcendrel.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;