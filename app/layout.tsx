import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { SITE_CONFIG } from "@/lib/data/site";
import { getPersonJsonLd, SITE_URL } from "@/lib/seo";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const syne = Syne({
  variable: "--font-subheader",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    template: `%s | ${SITE_CONFIG.fullName}`,
  },
  description: `Official portfolio of ${SITE_CONFIG.fullName}, FAA Certified Flight Instructor (CFI & CFII) and Commercial Pilot based at ${SITE_CONFIG.location}. Personalized flight & online ground instruction in English and French.`,
  keywords: [
    "Angel Ndeze",
    "Angel Ndeze Maombi",
    "Certified Flight Instructor",
    "CFI",
    "CFII",
    "Commercial Pilot",
    "Flight Instruction Florida",
    "Crystal River Airport",
    "KCGC",
    "Online Ground School",
    "Aviation Tutor",
  ],
  authors: [{ name: SITE_CONFIG.fullName, url: SITE_URL }],
  creator: SITE_CONFIG.fullName,
  icons: {
    icon: "/images/angel-portrait.png",
    shortcut: "/images/angel-portrait.png",
    apple: "/images/angel-portrait.png",
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: SITE_URL,
    siteName: SITE_CONFIG.fullName,
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    description: `FAA Certified Flight Instructor (CFI & CFII) & Commercial Pilot at ${SITE_CONFIG.location}.`,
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
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
    description: `FAA Certified Flight Instructor (CFI & CFII) & Commercial Pilot at ${SITE_CONFIG.location}.`,
    images: ["/images/angel-airfield.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getPersonJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-sky-band selection:text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
