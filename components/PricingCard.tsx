import Link from "next/link";
import { Check } from "@/components/icons";
import type { PricingPackage } from "@/lib/pricing";

type PricingCardProps = {
  pkg: PricingPackage;
  highlighted?: boolean;
};

export function PricingCard({ pkg, highlighted = false }: PricingCardProps) {
  return (
    <div
      className={`flex w-full flex-col rounded-2xl p-7 md:p-8 ${
        highlighted
          ? "ring-2 ring-silver/40"
          : "ring-1 ring-silver/15"
      } bg-gradient-to-br from-slate/20 to-midnight-deep/60`}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-semibold tracking-tight text-white">
          {pkg.name}
        </h3>
        <p className="text-sm text-silver-soft/80">{pkg.description}</p>
      </div>

      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-semibold tracking-tight text-white">
          {pkg.price}
        </span>
        <span className="text-sm text-silver-soft">
          {pkg.billingFrequency}
        </span>
      </div>

      <ul className="mt-6 flex flex-col gap-3" role="list">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm text-silver-soft/90">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8 flex">
        <Link
          href={pkg.ctaHref}
          className={`btn ${
            highlighted ? "btn-primary" : "btn-ghost"
          } w-full justify-center`}
        >
          {pkg.ctaLabel}
        </Link>
      </div>
    </div>
  );
}
