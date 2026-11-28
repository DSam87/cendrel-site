import Link from "next/link";
import { WebDevIcon } from "@/components/icons/WebDev";
import { GoogleBusinessIcon } from "@/components/icons/GoogleBusiness";
import { LocalSEOIcon } from "@/components/icons/LocalSEO";

const services = [
  {
    icon: <WebDevIcon className="w-8 h-8 text-[#6e2c2c]" />,
    title: "Web Development",
    description:
      "Custom, professional websites built to strengthen trust, improve brand presentation, and drive local engagement.",
    href: "/services/web-development",
  },
  {
    icon: <GoogleBusinessIcon className="w-8 h-8 text-[#6e2c2c]" />,
    title: "Google Business Management",
    description:
      "Complete profile management that keeps your information accurate and optimizes your presence for local search.",
    href: "/services/google-business",
  },
  {
    icon: <LocalSEOIcon className="w-8 h-8 text-[#6e2c2c]" />,
    title: "Local SEO",
    description:
      "Data-driven strategies to improve your visibility in local search results, ensuring more customers find and call you.",
    href: "/services/local-seo",
  },
];

export function ServicesOverview() {
  return (
    <section
      id="services"
      className="border-t border-[#d8d1c6] bg-white/50 px-6 py-20 md:px-10"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[#6e2c2c]">
          What we do
        </p>
        <h2
          id="services-heading"
          className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#222225] md:text-4xl"
        >
          Services tailored for local businesses
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group rounded-3xl border border-[#d8d1c6] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:border-[#c8c1b6]"
              aria-label={`${service.title} - Learn more`}
            >
              <div className="mb-4 rounded-2xl bg-[#f3efe8] p-3 w-fit">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-[#222225]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#55555c]">
                {service.description}
              </p>
              <p className="mt-4 text-sm font-medium text-[#6e2c2c] group-hover:opacity-70">
                Learn more &rarr;
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
