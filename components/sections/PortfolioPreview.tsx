import Link from "next/link";

const projects = [
  {
    title: "Local Restaurant Website",
    description: "Custom website with online ordering and Google Business integration.",
    tags: ["Web Development", "Google Business"],
    image: "/images/portfolio/project-1.webp",
  },
  {
    title: "Professional Services Firm",
    description: "Professional website with local SEO strategy for law practice visibility.",
    tags: ["Web Development", "Local SEO"],
    image: "/images/portfolio/project-2.webp",
  },
  {
    title: "Health & Wellness Brand",
    description: "Complete digital presence overhaul with GBP optimization and content strategy.",
    tags: ["Google Business", "Local SEO"],
    image: "/images/portfolio/project-3.webp",
  },
];

export function PortfolioPreview() {
  return (
    <section
      id="portfolio"
      className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10"
      aria-labelledby="portfolio-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
          Portfolio
        </p>
        <h2
          id="portfolio-heading"
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl"
        >
          Featured work
        </h2>
        <p className="mt-4 text-base leading-7 text-[#55555c] max-w-2xl">
          A selection of projects helping local businesses establish stronger
          digital presences.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-[#d8d1c6] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              {/* Image placeholder */}
              <div className="aspect-[4/3] bg-[#f3efe8] flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-[#d8d1c6]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#222225]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#55555c]">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#f3efe8] px-3 py-1 text-xs text-[#6e2c2c]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center text-sm font-medium text-[#6e2c2c] hover:opacity-70 transition"
          >
            View all projects &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
