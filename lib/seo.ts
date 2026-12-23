import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data/site";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://angelndeze.vercel.app";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.fullName,
      locale: "en_US",
      alternateLocale: ["fr_FR"],
      type: "website",
      images: [
        {
          url: "/images/angel-airfield.png",
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/angel-airfield.png"],
    },
  };
}

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.fullName,
    alternateName: SITE_CONFIG.name,
    jobTitle: SITE_CONFIG.role,
    url: SITE_URL,
    image: `${SITE_URL}/images/angel-airfield.png`,
    email: SITE_CONFIG.email,
    knowsLanguage: ["English", "French"],
    workLocation: {
      "@type": "Place",
      name: SITE_CONFIG.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Crystal River",
        addressRegion: "FL",
        addressCountry: "US",
      },
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "FAA Certified Flight Instructor (CFI & CFII)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "FAA Commercial Pilot (ASEL & AMEL, Instrument)",
      },
    ],
    sameAs: ["https://github.com/angelndeze"],
  };
}
