import { pricingPackages } from "@/lib/pricing";
import { PricingCard } from "./PricingCard";
import { Reveal } from "./Reveal";

export function PricingSection() {
  return (
    <section
      className="relative py-24 md:py-32"
      aria-labelledby="pricing-heading"
    >
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Straightforward Pricing</p>
          <h2
            id="pricing-heading"
            className="heading-display mt-5 text-4xl text-off-white md:text-5xl"
          >
            Professional websites. Transparent pricing.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-silver-soft">
            Clear quotes. No hidden fees. Pick the option that fits your
            business.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {pricingPackages.map((pkg, i) => (
            <div key={pkg.name} className="flex min-h-[28rem]">
              <Reveal delay={100}> 
                <PricingCard pkg={pkg} highlighted={i === 0} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
