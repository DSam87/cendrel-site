import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PricingSection } from "@/components/PricingSection";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceIcon } from "@/components/ServiceIcon";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Download,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "@/components/icons";
import { faqItems, processSteps, services } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />

            {/* Trust marquee */}
      <div className="border-y border-silver/10 bg-midnight-deep/50 py-2">
        <Marquee>
          {services.map((service) => (
            <span key={service.slug} className="flex items-center gap-10 md:gap-14">
              <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-silver">
                <ServiceIcon service={service} className="h-5 w-5 text-silver" />
                {service.title}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-silver/30" aria-hidden="true" />
            </span>
          ))}
        </Marquee>

      {/* Pricing */}
      <Reveal>
        <PricingSection />
      </Reveal>


      </div>

      {/* Services */}
      <section className="relative py-24 md:py-32" aria-labelledby="services-heading">
        <div className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-glow-slate opacity-60 blur-3xl" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">What we do</p>
                <h2 id="services-heading" className="heading-display mt-5 text-4xl text-off-white md:text-5xl">
                  Three disciplines.
                  <br />
                  One growth engine.
                </h2>
              </div>
              <p className="max-w-md text-silver-soft leading-relaxed">
                Every engagement is built around the three things your business needs to be found,
                trusted, and chosen in your local market.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 120} as="article" className="card-glow flex flex-col p-7 md:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                  <ServiceIcon service={service} className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">{service.title}</h3>
                <p className="mt-3 flex-1 text-silver-soft leading-relaxed">{service.summary}</p>
                <ul className="mt-5 space-y-2">
                  {service.outcomes.slice(0, 2).map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-silver-soft/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
                      {outcome}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white"
                >
                  Explore {service.shortTitle}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Cendrel */}
      <section className="relative py-24 md:py-32" aria-labelledby="why-heading">
        <div className="shell">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <p className="eyebrow">Why Cendrel</p>
                <h2 id="why-heading" className="heading-display mt-5 text-4xl text-off-white md:text-5xl">
                  Built for local businesses, <span className="text-shine">not for everyone.</span>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-silver-soft">
                  We don't do generic "marketing". We focus on the three disciplines that actually
                  move local businesses forward — and we apply them with the discipline of a
                  product team.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="glass rounded-2xl p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver"><Clock className="h-5 w-5" /></span>
                    <p className="mt-4 text-2xl font-semibold tracking-tight text-white">2–4 wks</p>
                    <p className="mt-1 text-sm text-silver-soft">Average website launch time</p>
                  </div>
                  <div className="glass rounded-2xl p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver"><TrendingUp className="h-5 w-5" /></span>
                    <p className="mt-4 text-2xl font-semibold tracking-tight text-white">4–12 wks</p>
                    <p className="mt-1 text-sm text-silver-soft">To see local search gains</p>
                  </div>
                  <div className="glass rounded-2xl p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver"><ShieldCheck className="h-5 w-5" /></span>
                    <p className="mt-4 text-2xl font-semibold tracking-tight text-white">Fixed quotes</p>
                    <p className="mt-1 text-sm text-silver-soft">Clear scope, no surprises</p>
                  </div>
                  <div className="glass rounded-2xl p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver"><Sparkles className="h-5 w-5" /></span>
                    <p className="mt-4 text-2xl font-semibold tracking-tight text-white">Ongoing</p>
                    <p className="mt-1 text-sm text-silver-soft">Support built in, not sold on</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150} as="figure" className="relative">
              <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-silver/20">
                <div className="aspect-[4/5] w-full bg-gradient-to-br from-slate via-midnight-deep to-midnight sm:aspect-square" aria-hidden="true">
                  <div className="bg-grid absolute inset-0" />
                  <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-silver opacity-50 blur-3xl" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/social/social-profile.png"
                  alt="Cendrel — built for local businesses"
                  className="absolute inset-0 h-full w-full object-cover opacity-90 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" aria-hidden="true" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-7 md:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Our edge</p>
                  <p className="heading-display mt-2 max-w-sm text-2xl text-white md:text-3xl">
                    A smaller team. A sharper focus. Better outcomes for local businesses.
                  </p>
                </figcaption>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative py-24 md:py-32" aria-labelledby="process-heading">
        <div className="pointer-events-none absolute left-[-6rem] top-0 h-96 w-96 rounded-full bg-glow-silver opacity-30 blur-3xl" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <div className="text-center">
              <p className="eyebrow justify-center">How it works</p>
              <h2 id="process-heading" className="heading-display mx-auto mt-5 max-w-2xl text-4xl text-off-white md:text-5xl">
                A simple path from &quot;invisible&quot; to &quot;found&quot;.
              </h2>
            </div>
          </Reveal>
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 100} as="li" className="card-glow relative p-7">
                <span className="text-sm font-semibold tracking-[0.2em] text-silver">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver-soft">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Resources */}
      <section className="relative py-16 md:py-24" aria-labelledby="resources-heading">
        <div className="shell">
          <Reveal>
            <div className="card-glow flex flex-col items-start justify-between gap-8 p-8 md:flex-row md:items-center md:p-10">
              <div className="flex items-start gap-5">
                <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate/70 ring-1 ring-silver/20 text-silver sm:flex">
                  <Download className="h-6 w-6" />
                </span>
                <div>
                  <p className="eyebrow">Free resource</p>
                  <h2 id="resources-heading" className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    The Local Business Website Checklist
                  </h2>
                  <p className="mt-2 max-w-xl text-silver-soft leading-relaxed">
                    The 12 questions your website must answer before a local customer trusts you.
                    Free to download — no email required.
                  </p>
                </div>
              </div>
              <a href="/resources/website-checklist.pdf" download className="btn btn-ghost shrink-0">
                Download PDF
                <ArrowUpRight className="h-4.5 w-4.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="relative py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Questions</p>
              <h2 id="faq-heading" className="heading-display mt-5 text-4xl text-off-white md:text-5xl">
                Common questions, honest answers.
              </h2>
              <Link href="/faq" className="group mt-8 inline-flex items-center gap-2 font-semibold text-white">
                View all FAQs
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <FaqAccordion items={faqItems.slice(0, 4)} defaultOpen={0} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
