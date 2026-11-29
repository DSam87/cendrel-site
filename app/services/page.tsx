import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ArrowRight, Check } from "@/components/icons";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web Development, Google Business Profile Management, and Local SEO — built for small and local businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Three disciplines. One growth engine."
        description="We combine web development, Google Business Profile management, and local SEO — the three things a local business needs to be found, trusted, and chosen."
      />

      <section className="relative pb-24 md:pb-32" aria-label="Services">
        <div className="shell space-y-6">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 80} as="article">
              <div
                className="card-glow group relative grid gap-8 overflow-hidden p-8 md:grid-cols-12 md:p-10 lg:p-12"
              >
                <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-glow-silver opacity-20 blur-3xl" aria-hidden="true" />
                <div className={`relative md:col-span-5 lg:col-span-4 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                    <ServiceIcon service={service} className="h-5.5 w-5.5" />
                  </span>
                  <h2 className="mt-6 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-silver-soft leading-relaxed">{service.summary}</p>
                </div>
                <div className={`relative flex flex-col justify-between gap-6 md:col-span-7 lg:col-span-8 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">How it works</p>
                    <p className="mt-3 text-sm leading-relaxed text-silver-soft">{service.detail}</p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {service.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-silver-soft/95">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center gap-5">
                    <Link href={`/services/${service.slug}`} className="btn btn-primary btn-sm">
                      Explore {service.shortTitle}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="/contact" className="link-underline text-sm font-semibold text-white">
                      Get a quote
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
