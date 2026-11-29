import Link from "next/link";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { CtaBand } from "./CtaBand";
import { ServiceIcon } from "./ServiceIcon";
import { ArrowRight, Check, ArrowUpRight } from "./icons";
import type { Service } from "@/lib/site";
import { services } from "@/lib/site";

export function ServiceDetail({ service }: { service: Service }) {
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow={service.accent}
        title={service.title}
        description={service.detail}
      />

      {/* Overview band */}
      <section className="relative pb-4" aria-label="Overview">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-3">
            {service.outcomes.map((outcome, i) => (
              <Reveal key={outcome} delay={i * 110} as="article" className="glass rounded-2xl p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver" aria-hidden="true">
                  <ServiceIcon service={service} className="h-4.5 w-4.5" />
                </span>
                <p className="mt-4 font-semibold leading-snug text-white">{outcome}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="relative py-20 md:py-28" aria-labelledby="included-heading">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow">What's included</p>
                <h2 id="included-heading" className="heading-display mt-5 text-3xl text-off-white md:text-4xl">
                  Everything you need to be found — and chosen.
                </h2>
                <p className="mt-5 text-silver-soft leading-relaxed">
                  A clear, scoped engagement — no fluff, no surprises. Every deliverable is built for
                  one outcome: more local customers finding your business.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/contact" className="btn btn-primary">
                    Start a conversation
                    <ArrowRight className="h-4.5 w-4.5" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.features.map((feature, i) => (
                  <Reveal key={feature} delay={i * 60} className="glass flex items-start gap-3.5 rounded-2xl p-5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-off-white/10 text-silver ring-1 ring-silver/25" aria-hidden="true">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium leading-relaxed text-off-white/95">{feature}</span>
                  </Reveal>
                ))}
              </ul>

              <Reveal delay={120} className="mt-8 rounded-2xl border border-silver/15 bg-slate/25 p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-silver">What you get</h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-silver-soft">
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-silver" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Next step + other services */}
      <section className="relative pb-20 md:pb-28" aria-label="Keep exploring">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="heading-display text-2xl text-off-white md:text-3xl">Pairs well with</h2>
              <Link href="/services" className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-white">
                All services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {otherServices.map((other, i) => (
              <Reveal key={other.slug} delay={i * 100} as="article">
                <Link
                  href={`/services/${other.slug}`}
                  className="card-glow group flex h-full flex-col p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                      <ServiceIcon service={other} className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-silver/60 transition group-hover:text-silver" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{other.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-silver-soft">{other.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
