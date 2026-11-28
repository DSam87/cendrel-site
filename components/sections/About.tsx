export function About() {
  return (
    <section
      id="about"
      className="border-t border-[#d8d1c6] px-6 py-20 md:px-10"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#222225] md:text-3xl"
          >
            Helping local businesses grow online.
          </h2>
        </div>

        <div>
          <p className="text-base leading-7 text-[#4b4b52]">
            Cendrel is built for local businesses that want to dominate their
            area online. We focus on high-quality web development, Google Business
            Profile optimization, and Local SEO to ensure your business looks
            professional, stays credible, and is easily discovered by your
            community.
          </p>
          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex items-center text-sm font-medium text-[#6e2c2c] hover:opacity-70 transition"
            >
              Start a conversation &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
