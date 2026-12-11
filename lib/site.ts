export interface SiteData {
  name: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  phone?: string;
  social?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export const site: SiteData = {
  name: "Cendrel",
  tagline: "Get found. Build trust. Grow your business.",
  description:
    "Cendrel is a digital growth agency for small and local businesses. We design fast websites, manage Google Business Profiles, and build local search presence — so customers find you first.",
  url: "https://cendrel.co",
  email: "sam@getcendrel.com",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  icon: "monitor" | "mapPin" | "search";
  accent: string;
  outcomes: string[];
  features: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web",
    summary: "Fast, modern websites that turn visitors into customers.",
    detail:
      "Handcrafted, conversion-focused websites built with modern tooling. Clean design, blazing fast load times, and mobile-first layouts designed to turn local search traffic into calls, bookings, and sales.",
    icon: "monitor",
    accent: "From first impression to phone call",
    outcomes: [
      "Fast, mobile-first sites that load in under a second",
      "Designed to convert — clear calls to action, trust signals, local credibility",
      "Google-ready SEO foundations built in from day one",
    ],
    features: [
      "Custom design, not templates",
      "Blazing-fast Core Web Vitals",
      "Local SEO structure built in",
      "Contact forms and booking flows",
      "Analytics and fast insights",
      "Ongoing maintenance & updates",
    ],
    deliverables: [
      "Designed, built & launched in 2–4 weeks",
      "Mobile-first layouts",
      "Local SEO foundation",
      "Launch support & handoff",
    ],
  },
  {
    slug: "google-business",
    title: "Google Business Profile Management",
    shortTitle: "GBP",
    summary: "Your Google Business Profile, optimized so you show up.",
    detail:
      "Your Google Business Profile is the first storefront most local customers ever see. We build it, optimize it, and keep it active — so your business wins the map pack and earns trust before the first visit.",
    icon: "mapPin",
    accent: "Win the map pack",
    outcomes: [
      "A fully optimized profile that shows up in the map pack",
      "Consistent, professional information that builds instant trust",
      "Reviews and posts that keep your listing alive",
    ],
    features: [
      "Profile setup & full optimization",
      "Weekly posts and photo updates",
      "Review strategy & response management",
      "Categories, services & attributes",
      "Insights and reporting",
      "Ongoing monitoring & updates",
    ],
    deliverables: [
      "Fully optimized listing in 1–2 weeks",
      "Ongoing monthly management",
      "Review & post cadence",
      "Monthly insights report",
    ],
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    shortTitle: "Local SEO",
    summary: "Rank where your customers search — and actually win.",
    detail:
      "Local search is a game of relevance, prominence, and proximity. We build the signals Google needs to rank you for the searches that matter in your market — citations, content, and the local map pack.",
    icon: "search",
    accent: "Show up where customers search",
    outcomes: [
      "Rank higher for the searches that bring in customers",
      "Build local authority with citations & consistent signals",
      "A sustainable traffic engine, not a quick fix",
    ],
    features: [
      "Keyword research for local intent",
      "On-page & technical SEO",
      "NAP citations & directory consistency",
      "Local content strategy",
      "Map pack optimization",
      "Monthly rank tracking & reporting",
    ],
    deliverables: [
      "Local keyword strategy",
      "On-page & technical fixes",
      "Citation building & cleanup",
      "Monthly reporting",
    ],
  },
];

export const faqItems = [
  {
    q: "What does Cendrel do?",
    a: "Cendrel is a digital growth agency for small and local businesses. We build fast, modern websites, manage your Google Business Profile, and run local SEO — so your business is found and trusted in your community.",
  },
  {
    q: "How much does a project cost?",
    a: "Every business is different. Websites are typically scoped per project — usually a flat project fee — and ongoing GBP management and local SEO run on a monthly basis. Get a free consultation and we'll give you a clear, fixed quote before any work begins.",
  },
  {
    q: "How long does it take to see results?",
    a: "A website launches in 2–4 weeks. Local SEO and Google Business Profile work typically compounds over 4–12 weeks. We report monthly so you always know what's changing.",
  },
  {
    q: "Do you work with my existing website?",
    a: "Yes. We can audit, redesign, or rebuild your existing site. If it's performing well and only needs tweaks, we can work with what you have — no rebuild required.",
  },
  {
    q: "What if I'm not happy?",
    a: "We're a small team and we stand behind our work. If something doesn't meet expectations, we'll fix it — that's the whole point of managing your growth.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes — ongoing maintenance, content updates, and active profile management are built into our process. You're never left alone after launch.",
  },
  {
    q: "How do I get started?",
    a: "Book a free consultation through the contact page. We'll talk through your goals, your market, and what's missing from your online presence — and give you a clear path forward.",
  },
];

export const processSteps = [
  {
    title: "Discover",
    body: "We audit your presence, understand your market, and define what \"found\" should mean for your business.",
  },
  {
    title: "Design",
    body: "We shape the plan: architecture, design system, messaging, and the exact signals Google needs.",
  },
  {
    title: "Build",
    body: "Handcrafted, fast, and tested — built to convert visitors into customers.",
  },
  {
    title: "Grow",
    body: "We monitor, optimize, and keep your listing active. Growth is ongoing, not one-off.",
  },
];
