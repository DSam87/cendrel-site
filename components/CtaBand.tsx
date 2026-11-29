import Link from "next/link";
import { ArrowRight } from "./icons";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-x-0 top-1/2 -z-0 h-px bg-gradient-to-r from-transparent via-silver/25 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-silver opacity-25 blur-3xl" aria-hidden="true" />

      <div className="shell relative">
        <div className="glass relative overflow-hidden rounded-[2rem] px-8 py-14 text-center md:px-16 md:py-20">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative">
            <p className="eyebrow justify-center">Free consultation</p>
            <h2 className="heading-display mx-auto mt-6 max-w-2xl text-3xl text-off-white md:text-5xl">
              Get found. Build trust. <span className="text-shine">Grow your business.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-silver-soft md:text-lg">
              30 minutes, straight talk, zero pressure. We'll tell you what's missing from your
              online presence and what a clear path forward looks like.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">
                Book a free consultation
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
