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
    description: "One-time project",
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
    ctaLabel: "Get started",
    ctaHref: "/contact",
  },
  {
    name: "Website Maintenance",
    description: "Ongoing care",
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
    ctaLabel: "Get started",
    ctaHref: "/contact",
  },
];
