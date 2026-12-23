"use client";

import { PageShell } from "@/components/layout/page-shell";
import { useLocale } from "@/components/providers/locale-provider";
import { SITE_CONFIG } from "@/lib/data/site";

const IMPRINT_CONTENT = {
  en: {
    eyebrow: "Legal",
    title: "Imprint",
    updated: "Effective: December 2026",
    sections: [
      {
        heading: "1. Publisher & Editorial Responsibility",
        body: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}. Base of operations: ${SITE_CONFIG.location} (KCGC), United States.`,
      },
      {
        heading: "2. Contact Information",
        body: `Electronic mail: ${SITE_CONFIG.email}. Appointments may be scheduled via the booking links provided on this website.`,
      },
      {
        heading: "3. Professional Credentials",
        body: "Federal Aviation Administration (FAA) Certified Flight Instructor (CFI & CFII) and Commercial Pilot (Airplane Single-Engine Land & Multi-Engine Land, Instrument).",
      },
      {
        heading: "4. Hosting Provider",
        body: "This website is hosted by Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, United States.",
      },
      {
        heading: "5. Intellectual Property",
        body: "All original text, photography, layout, and biographical materials published on this website are the exclusive property of Angel Ndeze Maombi unless otherwise stated. Any unauthorized reproduction, distribution, or commercial use is prohibited.",
      },
    ],
  },
  fr: {
    eyebrow: "Mentions Légales",
    title: "Mentions légales",
    updated: "En vigueur : Décembre 2026",
    sections: [
      {
        heading: "1. Éditeur et responsable de la publication",
        body: `${SITE_CONFIG.fullName} — Pilote Professionnelle & Instructrice de Vol. Base d'opérations : ${SITE_CONFIG.location} (KCGC), États-Unis.`,
      },
      {
        heading: "2. Coordonnées",
        body: `Courrier électronique : ${SITE_CONFIG.email}. Les rendez-vous peuvent être planifiés via les liens dédiés présents sur ce site.`,
      },
      {
        heading: "3. Qualifications professionnelles",
        body: "Instructrice de vol certifiée par la Federal Aviation Administration (FAA — CFI & CFII) et Pilote Commerciale (Monomoteur et Multimoteur terrestre, Qualification aux instruments).",
      },
      {
        heading: "4. Hébergement",
        body: "Ce site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.",
      },
      {
        heading: "5. Propriété intellectuelle",
        body: "L'ensemble des textes, photographies, éléments graphiques et contenus biographiques publiés sur ce site sont la propriété exclusive d'Angel Ndeze Maombi, sauf mention contraire. Toute reproduction ou utilisation non autorisée est interdite.",
      },
    ],
  },
} as const;

export default function ImprintPage() {
  const { locale } = useLocale();
  const content = IMPRINT_CONTENT[locale];

  return (
    <PageShell>
      <article className="max-w-4xl mt-12">
        <h1 className="mt-4 font-serif text-5xl tracking-tight text-foreground sm:text-6xl">
          {content.title}
        </h1>
        <p className="mt-3 text-xs tracking-wide text-muted-foreground">
          {content.updated}
        </p>

        <div className="mt-12 space-y-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl text-bold tracking-tight text-foreground">
                {section.heading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
