import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight, Compass, Heart, ShieldCheck, Sparkles, TrendingUp } from "@/components/icons";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Cendrel is a digital growth agency for small and local businesses — built to help you be found, trusted, and chosen.",
};

const values = [
  {
    icon: Compass,
    title: "Local-first",
    body: "Every decision is made in the context of a real local market — your neighborhood, your customers, your area.",
  },
  {
    icon: ShieldCheck,
    title: "Honest by default",
    body: "Clear scopes, fixed quotes, and straight answers about what will and won't work. No empty promises.",
  },
  {
    icon: TrendingUp,
    title: "Growth, not decoration",
    body: "We build for outcomes — more calls, more bookings, more appointments. Pretty is not the goal.",
  },
  {
    icon: Heart,
    title: "A small, senior team",
    body: "You work with the people who build the work — not a call center or a sales funnel.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Cendrel"
        title="A small team, a sharp focus, a local point of view."
        description="Cendrel was built for small and local businesses that deserve better than templated websites, forgotten Google listings, and invisible search presence."
      />

      {/* Story */}
      <section className="relative pb-20 md:pb-28" aria-labelledby="story-heading">
        <div className="shell">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div>
                <p className="eyebrow">Our story</p>
                <h2 id="story-heading" className="heading-display mt-5 text-3xl text-off-white md:text-5xl">
                  Built for the businesses that <span className="text-shine">feed their towns.</span>
                </h2>
                <div className="mt-6 space-y-4 leading-relaxed text-silver-soft">
                  <p>
                    Local businesses work hard for referrals and foot traffic — then they disappear
                    online. They rely on word of mouth while their competitors get the clicks.
                  </p>
                  <p>
                    Cendrel exists to fix that. We combine the three disciplines that actually move
                    local businesses forward — websites, Google Business Profiles, and local SEO —
                    and apply them with the discipline of a product team.
                  </p>
                  <p>
                    It's a focused practice on purpose. Depth beats breadth, and local businesses
                    deserve a partner that actually understands their world.
                  </p>
                </div>
                <Link href="/contact" className="btn btn-primary mt-8">
                  Work with us
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={150} as="figure" className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-silver/20">
                <div className="aspect-[4/5] w-full bg-gradient-to-br from-slate via-midnight-deep to-midnight" aria-hidden="true">
                  <div className="bg-grid absolute inset-0" />
                  <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-silver opacity-50 blur-3xl" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/social/social-profile.png"
                  alt="Cendrel — built for local businesses"
                  className="absolute inset-0 h-full w-full object-cover opacity-90 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent" aria-hidden="true" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Our promise</p>
                  <p className="mt-2 text-lg font-semibold leading-snug text-white">
                    Better presence, measured in customers — not impressions.
                  </p>
                </figcaption>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20 md:py-28" aria-labelledby="values-heading">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">How we work</p>
              <h2 id="values-heading" className="heading-display mt-5 text-3xl text-off-white md:text-5xl">
                Values that shape every engagement.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 90} as="article" className="card-glow p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                  <value.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver-soft">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Practice */}
      <section className="relative py-20 md:py-28" aria-labelledby="practice-heading">
        <div className="shell grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">Our practice</p>
              <h2 id="practice-heading" className="heading-display mt-5 text-3xl text-off-white md:text-5xl">
                Three disciplines, one team.
              </h2>
              <p className="mt-5 leading-relaxed text-silver-soft">
                We don't outsource or hand out work to strangers. The same team that advises you is
                the team that builds your website, optimizes your listing, and tracks your rankings.
              </p>
              <ul className="mt-8 space-y-4">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-silver/15 bg-slate/25 px-6 py-5 transition hover:border-silver/35 hover:bg-slate/40"
                    >
                      <span className="flex items-center gap-4">
                        <Sparkles className="h-5 w-5 text-silver" />
                        <span className="font-semibold text-white">{service.title}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 text-silver/60 transition group-hover:translate-x-1 group-hover:text-silver" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={150} className="grid gap-5">
            <div className="glass rounded-2xl p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Who we serve</p>
              <p className="mt-3 text-lg font-semibold leading-snug text-white">Local businesses that can't afford to be invisible.</p>
              <p className="mt-3 text-sm leading-relaxed text-silver-soft">
                Restaurants, salons, trades, clinics, retail, and professional services — anyone whose
                customers come from the neighborhood, not the internet at large.
              </p>
            </div>
            <div className="glass rounded-2xl p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">What you get</p>
              <p className="mt-3 text-lg font-semibold leading-snug text-white">A partner, not a vendor.</p>
              <p className="mt-3 text-sm leading-relaxed text-silver-soft">
                Clear communication, honest timelines, and ongoing support. You're never left alone
                after launch.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
