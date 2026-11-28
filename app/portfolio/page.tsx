import { getPageMetadata } from "@/lib/metadata";

export const metadata = getPageMetadata(
  "Portfolio | Cendrel Web Development & Local SEO",
  "View our portfolio of projects helping local businesses establish stronger digital presences through web development, Google Business Profile management, and local SEO."
);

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
  {
    title: "Retail Store Redesign",
    description: "Modern e-commerce website with local pickup and delivery integration.",
    tags: ["Web Development", "Local SEO"],
    image: "/images/portfolio/project-4.webp",
  },
  {
    title: "Home Services Company",
    description: "Lead generation website with GBP optimization and review management.",
    tags: ["Google Business", "Local SEO"],
    image: "/images/portfolio/project-5.webp",
  },
  {
    title: "Medical Practice Website",
    description: "HIPAA-compliant website with appointment scheduling and local SEO.",
    tags: ["Web Development", "Local SEO"],
    image: "/images/portfolio/project-6.webp",
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
            Portfolio
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#222225] md:text-5xl">
            Featured work
          </h1>
          <p className="mt-6 text-lg leading-8 text-[#4b4b52]">
            A selection of projects helping local businesses establish stronger
            digital presences.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="border-t border-[#d8d1c6] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-[#d8d1c6] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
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
      </section>

      {/* CTA */}
      <section className="border-t border-[#d8d1c6] bg-[#222225] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
            Ready to see results like these?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-7 text-[#d6d6db]">
            Let&apos;s discuss how we can help your business grow online.
          </p>
          <div className="mt-8">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3 text-sm font-medium text-[#222225] transition hover:opacity-90"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
