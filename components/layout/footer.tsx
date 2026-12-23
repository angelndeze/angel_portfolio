"use client";

import Link from "next/link";
import { Share2, UserPlus } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { SITE_CONFIG } from "@/lib/data/site";
import { downloadVCard, shareOrDownloadContact } from "@/lib/vcard";

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "WhatsApp", href: "https://wa.me/10000000000" },
] as const;

export function Footer() {
  const { locale, t } = useLocale();

  const navLinks = [
    { label: locale === "fr" ? "Accueil" : "Home", href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.journey, href: "/journey" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.qualifications, href: "/qualifications" },
    { label: t.nav.testimonials, href: "/testimonials" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const legalLinks = [
    {
      label: locale === "fr" ? "Confidentialité" : "Privacy",
      href: "/privacy",
    },
    {
      label: locale === "fr" ? "Mentions légales" : "Imprint",
      href: "/imprint",
    },
    {
      label: locale === "fr" ? "Avis juridique" : "Legal Notice",
      href: "/legal-notice",
    },
  ];

  return (
    <footer className="mt-auto w-full border-t border-hairline bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-xl italic text-foreground">
              Navigation
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-muted-foreground">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-serif text-xl italic text-foreground">
              {locale === "fr" ? "Réseaux" : "Socials"}
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  {social.label}
                </a>
              ))}
              <a
                href="https://calendly.com/angelndeze9/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {t.footer.schedule}
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl italic text-foreground">
              {locale === "fr" ? "Mentions Légales" : "Legal"}
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
              {legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={downloadVCard}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-3 text-xs font-medium tracking-[0.06em] uppercase text-background transition-opacity hover:opacity-90"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>{locale === "fr" ? "Ajouter le contact" : "Add Contact"}</span>
              </button>

              <button
                type="button"
                onClick={shareOrDownloadContact}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-band px-5 py-3 text-xs font-medium tracking-[0.06em] uppercase text-foreground transition-colors hover:bg-sky-band/80"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{locale === "fr" ? "Partager le contact" : "Share Contact"}</span>
              </button>

              <a
                href="https://calendar.app.google/phqBkcRqPZeveyNh8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-hairline bg-background px-5 py-3 text-xs font-medium tracking-[0.06em] uppercase text-foreground transition-colors hover:bg-sky-band/40"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0"
                >
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>{t.footer.schedule}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-hairline pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {SITE_CONFIG.fullName}</span>
          <span>{t.hero.role}</span>
        </div>
      </div>
    </footer>
  );
}
