import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Star } from "@/components/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      {/* Background layers */}
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-glow-silver opacity-60 animate-glow-pan blur-3xl"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute right-[-8rem] top-1/3 h-80 w-80 rounded-full bg-glow-slate opacity-80 blur-3xl" aria-hidden="true" />
      <div className="bg-noise pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="lg:col-span-7 xl:col-span-6">
          <div className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-silver/25 bg-silver/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-silver-soft backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-silver opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-silver" />
            </span>
            Digital growth agency
          </div>

          <h1 className="heading-display mt-7 text-[2.75rem] leading-[1.04] text-off-white md:text-6xl lg:text-[4.6rem]">
            Get <span className="text-shine">found.</span>
            <br />
            Build trust.
            <br />
            Grow your business.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-silver-soft md:text-xl">
            We help small and local businesses get seen, trusted, and chosen — with fast websites,
            a Google Business Profile that wins the map pack, and local search presence that compounds.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/contact" className="btn btn-primary">
              Book a free consultation
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
            <Link href="/services" className="btn btn-ghost">
              Explore services
              <ArrowUpRight className="h-4.5 w-4.5" />
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-silver">
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 text-off-white" />
              5-star standard
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-silver" />
              Built for local businesses
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-silver" aria-hidden="true" />
              No long-term lock-ins
            </span>
          </div>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-5 xl:col-span-6">
          <div className="relative mx-auto max-w-md">
            {/* Ambient glow */}
            <div className="absolute inset-0 -z-0 scale-110 rounded-full bg-glow-silver opacity-40 blur-3xl" aria-hidden="true" />

            {/* Main card: website preview */}
            <div className="glass relative z-10 overflow-hidden rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-1.5 pb-4" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-silver/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-silver/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-silver/20" />
                <span className="ml-2 h-5 flex-1 rounded-md bg-midnight-deep/70 px-3 text-[10px] font-medium text-silver/60 flex items-center">
                  yourbusiness.com
                </span>
              </div>
              <div className="rounded-2xl bg-midnight-deep/70 p-5 ring-1 ring-silver/15">
                <div className="h-3 w-2/3 rounded-full bg-gradient-to-r from-off-white/90 via-silver to-off-white/70" aria-hidden="true" />
                <div className="mt-2.5 h-2 w-1/2 rounded-full bg-silver/30" aria-hidden="true" />
                <div className="mt-5 grid grid-cols-3 gap-2.5" aria-hidden="true">
                  <div className="h-16 rounded-xl bg-gradient-to-br from-slate/60 to-slate-deep/40 ring-1 ring-silver/15" />
                  <div className="h-16 rounded-xl bg-gradient-to-br from-slate/40 to-slate-deep/30 ring-1 ring-silver/10" />
                  <div className="h-16 rounded-xl bg-gradient-to-br from-slate/50 to-slate-deep/35 ring-1 ring-silver/15" />
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-deep/50 px-4 py-3 ring-1 ring-silver/10" aria-hidden="true">
                  <div className="h-2 w-16 rounded-full bg-silver/40" />
                  <div className="h-7 w-20 rounded-full bg-off-white" />
                </div>
              </div>
            </div>

            {/* Floating card: GBP / map pack */}
            <div className="absolute -left-4 top-1/3 z-20 w-52 animate-float-slow md:-left-10" aria-hidden="true">
              <div className="glass rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate text-silver">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-silver">Google Maps</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-white">#1 in map pack</p>
                <div className="mt-2 flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-off-white" />
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-silver">4.9 · 128 local reviews</p>
              </div>
            </div>

            {/* Floating card: growth */}
            <div className="absolute -right-3 bottom-8 z-20 w-56 animate-float-slower md:-right-8" aria-hidden="true">
              <div className="glass rounded-2xl p-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-silver">Local leads</span>
                  <span className="rounded-full bg-off-white/10 px-2 py-0.5 text-[10px] font-bold text-off-white">+48%</span>
                </div>
                <svg viewBox="0 0 220 60" className="mt-2 w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="heroLine" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 50 L28 44 L56 46 L84 30 L112 34 L140 20 L168 24 L196 8 L220 12 L220 60 L0 60 Z" fill="url(#heroLine)" />
                  <path d="M0 50 L28 44 L56 46 L84 30 L112 34 L140 20 L168 24 L196 8 L220 12" fill="none" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="mt-1.5 text-[11px] text-silver">Last 90 days, this quarter</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
