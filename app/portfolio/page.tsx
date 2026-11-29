import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ArrowRight, ArrowUpRight, Check, MapPin, Star, TrendingUp } from "@/components/icons";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "A look at the work Cendrel builds — fast websites, optimized Google Business Profiles, and local search presence for small and local businesses.",
};

const capabilityLabel = (slug: string) => {
  if (slug === "web-development") return "Design & build";
  if (slug === "google-business") return "Profile management";
  return "Local search";
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="The work behind the growth."
        description="No fake client logos — instead, a clear look at the three capabilities Cendrel delivers: fast websites, optimized local listings, and search presence built to win."
      />

      {/* Capability showcase */}
      <section className="relative pb-16 md:pb-24" aria-labelledby="capabilities-heading">
        <div className="pointer-events-none absolute left-[-8rem] top-10 h-96 w-96 rounded-full bg-glow-slate opacity-50 blur-3xl" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">What we build</p>
                <h2 id="capabilities-heading" className="heading-display mt-5 text-4xl text-off-white md:text-5xl">
                  Three capabilities, one local advantage.
                </h2>
              </div>
              <p className="max-w-md text-silver-soft leading-relaxed">
                Each capability is a production-grade deliverable — not a draft, not a template.
                Here's what that looks like in practice.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 space-y-6">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={Math.min(i * 80, 120)} as="article" className="card-glow overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  {/* Preview panel */}
                  <div className="relative overflow-hidden border-b border-silver/10 p-6 md:p-8 lg:col-span-5 lg:border-b-0 lg:border-r" aria-hidden="true">
                    <div className="bg-grid absolute inset-0 opacity-60" />
                    {service.icon === "monitor" && <WebsitePreview />}
                    {service.icon === "mapPin" && <GbpPreview />}
                    {service.icon === "search" && <SeoPreview />}
                  </div>

                  {/* Copy panel */}
                  <div className="flex flex-col justify-center p-7 md:p-9 lg:col-span-7">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                      <ServiceIcon service={service} className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-silver">
                      {capabilityLabel(service.slug)}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-silver-soft">{service.detail}</p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {service.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-silver-soft/95">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <Link href={`/services/${service.slug}`} className="btn btn-primary btn-sm">
                        Explore {service.shortTitle}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link href="/contact" className="link-underline text-sm font-semibold text-white">
                        Get started
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes band */}
      <section className="relative py-20 md:py-28" aria-labelledby="outcomes-heading">
        <div className="shell">
          <Reveal>
            <div className="text-center">
              <p className="eyebrow justify-center">Proof, plainly</p>
              <h2 id="outcomes-heading" className="heading-display mx-auto mt-5 max-w-2xl text-3xl text-off-white md:text-4xl">
                What good looks like for a local business.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: TrendingUp,
                label: "2–4 weeks",
                body: "From kickoff to a fast, mobile-first website live and ready to convert local visitors.",
              },
              {
                icon: Star,
                label: "4–12 weeks",
                body: "Typical time to see real gains in map pack visibility and local search rankings.",
              },
              {
                icon: ArrowUpRight,
                label: "Ongoing",
                body: "Profiles, posts, reviews and rankings kept active — growth compounds, not one-off.",
              },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 100} as="article" className="glass rounded-2xl p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                  <item.icon className="h-5 w-5" />
                </span>
                <p className="mt-5 text-xl font-semibold tracking-tight text-white">{item.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-silver-soft">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

/* ---------- CSS-crafted capability previews ---------- */

function WebsitePreview() {
  return (
    <div className="relative z-10 mx-auto max-w-[19rem]">
      <div className="overflow-hidden rounded-2xl border border-silver/20 bg-midnight-deep/90 shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-silver/15 px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-silver/40" />
          <span className="h-2 w-2 rounded-full bg-silver/30" />
          <span className="h-2 w-2 rounded-full bg-silver/20" />
          <span className="ml-2 flex h-4 flex-1 items-center rounded bg-slate/40 px-2 text-[8px] font-medium text-silver/60">
            happybakery.com
          </span>
        </div>
        <div className="space-y-3 p-4">
          <div className="h-2.5 w-3/4 rounded-full bg-gradient-to-r from-off-white/90 via-silver to-off-white/60" />
          <div className="h-4 w-1/2 rounded-full bg-off-white" />
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="h-12 rounded-lg bg-gradient-to-br from-slate/80 to-slate-deep/50 ring-1 ring-silver/15" />
            <div className="h-12 rounded-lg bg-gradient-to-br from-slate/60 to-slate-deep/40 ring-1 ring-silver/10" />
            <div className="h-12 rounded-lg bg-gradient-to-br from-slate/70 to-slate-deep/45 ring-1 ring-silver/15" />
          </div>
          <div className="flex items-center justify-between rounded-lg bg-slate/30 px-3 py-2 ring-1 ring-silver/10">
            <span className="h-1.5 w-16 rounded-full bg-silver/40" />
            <span className="h-5 w-14 rounded-full bg-off-white" />
          </div>
        </div>
      </div>
      <span className="absolute -bottom-3 -right-2 rotate-[4deg] rounded-full bg-off-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-midnight shadow-lg">
        1.2s load
      </span>
    </div>
  );
}

function GbpPreview() {
  return (
    <div className="relative z-10 mx-auto max-w-[19rem]">
      <div className="overflow-hidden rounded-2xl border border-silver/20 bg-midnight-deep/90 p-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate text-silver ring-1 ring-silver/25">
            <MapPin className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Maple Street Salon</p>
            <div className="mt-0.5 flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3 w-3 text-off-white" />
              ))}
              <span className="ml-1 text-[10px] text-silver">4.9 · 128 reviews</span>
            </div>
          </div>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-silver-soft">
          Salon &amp; Spa · Open now
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Call", "Directions", "Website"].map((label) => (
            <span key={label} className="flex h-9 items-center justify-center rounded-lg bg-slate/40 text-[10px] font-semibold text-silver-soft ring-1 ring-silver/10">
              {label}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-slate/25 px-3 py-2 ring-1 ring-silver/10">
          <span className="text-[10px] font-semibold text-silver-soft">Map pack</span>
          <span className="rounded-full bg-off-white/10 px-2 py-0.5 text-[9px] font-bold text-white ring-1 ring-silver/20">#1</span>
        </div>
      </div>
    </div>
  );
}

function SeoPreview() {
  const rows = [
    { term: "plumber near me", pos: "1", up: true },
    { term: "emergency plumbing", pos: "2", up: true },
    { term: "local plumbing repair", pos: "3", up: true },
    { term: "drain cleaning services", pos: "5", up: false },
    { term: "water heater repair", pos: "7", up: false },
  ];
  return (
    <div className="relative z-10 mx-auto max-w-[19rem]">
      <div className="overflow-hidden rounded-2xl border border-silver/20 bg-midnight-deep/90 p-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-silver/10 pb-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-silver">Rankings</p>
          <span className="flex items-center gap-1 text-[10px] font-bold text-off-white">
            <TrendingUp className="h-3 w-3" /> +48%
          </span>
        </div>
        <div className="mt-3 space-y-2.5">
          {rows.map((row) => (
            <div key={row.term} className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate/60 text-[10px] font-bold text-off-white ring-1 ring-silver/15">
                {row.pos}
              </span>
              <span className="flex-1 text-[11px] font-medium text-silver-soft">{row.term}</span>
              <span className={`text-[10px] font-bold ${row.up ? "text-off-white" : "text-silver/60"}`}>
                {row.up ? "▲" : "▼"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

