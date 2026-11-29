import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-glow-silver opacity-50 blur-3xl"
        aria-hidden="true"
      />
      <div className="shell relative">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="heading-display mt-6 max-w-4xl text-[2.6rem] leading-[1.05] text-off-white md:text-6xl lg:text-7xl animate-fade-up" style={{ animationDelay: "120ms" }}>
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-silver-soft md:text-xl animate-fade-up" style={{ animationDelay: "240ms" }}>
          {description}
        </p>
      </div>
    </section>
  );
}
