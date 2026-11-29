import Link from "next/link";
import { navLinks, services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { ArrowUpRight, MapPin, Mail } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-silver/10 bg-midnight-deep">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-glow-silver opacity-40 blur-3xl" aria-hidden="true" />

      <div className="shell relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="h-9" />
            <p className="mt-5 max-w-sm text-silver-soft/90 leading-relaxed">
              {site.tagline} A digital growth agency for small and local businesses — built to be found, trusted, and chosen.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              <Mail className="h-4 w-4" />
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-silver-soft/80 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-silver-soft/80 transition hover:text-white"
                  >
                    {service.title}
                    <ArrowUpRight className="h-3.5 w-3.5 text-silver/0 transition group-hover:text-silver" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Get started</h2>
            <p className="mt-4 text-sm leading-relaxed text-silver-soft/80">
              Free consultation — 30 minutes, no pressure, clear next steps.
            </p>
            <Link href="/contact" className="btn btn-ghost btn-sm mt-5">
              Book a call
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-silver/10 pt-6 text-xs text-silver/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            Built for local businesses — everywhere they grow.
          </p>
        </div>
      </div>
    </footer>
  );
}
