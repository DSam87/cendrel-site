import type { Metadata } from "next";

const baseUrl = "https://www.getcendrel.com";
const defaultImage = "/images/og-default.png";

export const site = {
  name: "Cendrel",
  tagline: "Web Development, Google Business Profile Management & Local SEO",
  email: "sam@getcendrel.com",
  url: baseUrl,
};

export const defaultMetadata: Metadata = {
  title: {
    default: "Cendrel — Web Development, Google Business Profile & Local SEO",
    template: `%s | Cendrel`,
  },
  description:
    "Cendrel helps local businesses grow through professional web development, Google Business Profile management, and strategic local SEO. Build a stronger online presence that attracts customers.",
  metadataBase: new URL(baseUrl),
  openGraph: {
    title: "Cendrel — Web Development, Google Business Profile & Local SEO",
    description:
      "Cendrel helps local businesses grow through professional web development, Google Business Profile management, and strategic local SEO.",
    type: "website",
    url: baseUrl,
    siteName: "Cendrel",
    images: [
      {
        url: defaultImage,
        width: 1200,
        height: 630,
        alt: "Cendrel - Digital Services for Local Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cendrel — Web Development, Google Business Profile & Local SEO",
    description:
      "Cendrel helps local businesses grow through professional web development, Google Business Profile management, and strategic local SEO.",
    images: [defaultImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export function getPageMetadata(
  title: string,
  description: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
