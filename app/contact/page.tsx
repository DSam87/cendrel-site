import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { Clock, Mail, MapPin } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free consultation with Cendrel — web development, Google Business Profile management, and local SEO for small and local businesses.",
};

const expectations = [
  {
    icon: Clock,
    title: "30-minute consultation",
    body: "We talk through your goals, your market, and what's missing — then agree a clear next step together.",
  },
  {
    icon: Mail,
    title: "Reply within one business day",
    body: "You'll hear back from a real person — not an auto-responder — within one business day.",
  },
  {
    icon: MapPin,
    title: "Local-first, always",
    body: "We understand what it means to serve a neighborhood. That lens shapes every recommendation we make.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build your presence."
        description="Tell us about your business and what you want to achieve. We'll reply within one business day with a clear, honest path forward."
      />

      <section className="relative pb-20 md:pb-28" aria-label="Contact form">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">What happens next</p>
              <ul className="mt-8 space-y-5">
                {expectations.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate/70 ring-1 ring-silver/20 text-silver">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-silver-soft">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="glass mt-8 rounded-2xl p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver">Direct email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline mt-2 inline-block text-lg font-semibold text-white"
                >
                  {site.email}
                </a>
                <p className="mt-3 text-sm text-silver-soft">Prefer email? It&apos;s the fastest way to reach us.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
