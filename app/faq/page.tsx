import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowRight, Sparkles } from "@/components/icons";
import { faqItems } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers about Cendrel — services, pricing, timelines, and how we work with small and local businesses.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered honestly."
        description="No marketing fluff — just straight answers about what Cendrel does, how it works, and what to expect."
      />

      <section className="relative pb-8 md:pb-14" aria-label="Frequently asked questions">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Still curious?</p>
              <h2 className="heading-display mt-5 text-3xl text-off-white md:text-4xl">
                Didn't find your answer?
              </h2>
              <p className="mt-5 text-silver-soft leading-relaxed">
                Every business is different. Book a consultation and we'll talk through your specific
                questions — no pressure either way.
              </p>
              <Link href="/contact" className="btn btn-primary mt-8">
                Book a free consultation
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
              <div className="glass mt-8 rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <p className="text-sm font-semibold text-white">Free 30-minute consultation</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-silver-soft">
                  No commitment required — just an honest conversation about your business.
                </p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal delay={100}>
              <FaqAccordion items={faqItems} defaultOpen={0} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
