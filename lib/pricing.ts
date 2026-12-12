export type PricingPackage = {
  name: string;
  description: string;
  price: string;
  billingFrequency: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
};

export const pricingPackages: PricingPackage[] = [
  {
    name: "Business Website",
    description:
      "A professional website built from scratch — designed for local businesses that need to be found, trusted, and chosen.",
    price: "$750",
    billingFrequency: "one-time",
    features: [
      "Up to 5 pages",
      "Professional website design",
      "Mobile responsive",
      "Contact form integration",
      "Basic on-page SEO",
      "Deployment and launch",
    ],
    ctaLabel: "Get Your Website",
    ctaHref: "/contact?service=website",
  },
  {
    name: "Website Maintenance",
    description:
      "Keep your site secure, fast, and up to date with reliable hosting, updates, and technical support.",
    price: "$149",
    billingFrequency: "/month",
    features: [
      "Website hosting",
      "Security updates",
      "Uptime monitoring",
      "Minor content updates",
      "Routine maintenance",
      "Technical support",
    ],
    ctaLabel: "Get Website Care",
    ctaHref: "/contact?service=maintenance",
  },
];
