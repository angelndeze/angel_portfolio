"use client";

import { PageShell } from "@/components/layout/page-shell";
import { useLocale } from "@/components/providers/locale-provider";

const LEGAL_NOTICE_CONTENT = {
  en: {
    eyebrow: "Legal",
    title: "Legal Notice",
    updated: "Effective: December 2026",
    sections: [
      {
        heading: "1. Informational Purpose Only",
        body: "The materials on this website are provided for general informational and professional portfolio purposes. Nothing on this site constitutes a binding flight-training contract, an offer of employment, or an official aviation operations manual.",
      },
      {
        heading: "2. Regulatory Compliance",
        body: "All flight instruction and commercial pilot services are conducted strictly in accordance with applicable Federal Aviation Administration (FAA) regulations, aircraft airworthiness requirements, and local airport operating procedures.",
      },
      {
        heading: "3. Limitation of Liability",
        body: "While reasonable care is taken to keep flight hours, credentials, and availability accurate, Angel Ndeze Maombi makes no warranties regarding the completeness or uninterrupted availability of this website and shall not be liable for any indirect or consequential damages arising from its use.",
      },
      {
        heading: "4. External Links",
        body: "This website contains links to external third-party services (including Calendly, Google Calendar, Google Drive, GitHub, and social platforms). Angel Ndeze Maombi has no control over the content or practices of those external sites and assumes no responsibility for them.",
      },
      {
        heading: "5. Governing Law",
        body: "This Legal Notice is governed by the laws of the State of Florida, United States, without regard to conflict-of-law principles.",
      },
    ],
  },
  fr: {
    eyebrow: "Mentions Légales",
    title: "Avis juridique",
    updated: "En vigueur : Décembre 2026",
    sections: [
      {
        heading: "1. Caractère informatif",
        body: "Les informations présentées sur ce site sont fournies à titre purement informatif et professionnel. Elles ne constituent ni un contrat de formation au pilotage, ni une offre d'emploi ferme, ni un manuel d'exploitation aéronautique.",
      },
      {
        heading: "2. Conformité réglementaire",
        body: "Toute activité d'instruction de vol et de pilotage commercial est exercée dans le strict respect de la réglementation de la Federal Aviation Administration (FAA) et des procédures opérationnelles applicables.",
      },
      {
        heading: "3. Limitation de responsabilité",
        body: "Bien que tout soit mis en œuvre pour maintenir l'exactitude des heures de vol et des qualifications affichées, Angel Ndeze Maombi ne saurait être tenue responsable des dommages directs ou indirects résultant de l'accès ou de l'utilisation de ce site.",
      },
      {
        heading: "4. Liens externes",
        body: "Ce site comporte des liens vers des services tiers (Calendly, Google Calendar, Google Drive, GitHub, réseaux sociaux). Angel Ndeze Maombi n'exerce aucun contrôle sur ces plateformes et décline toute responsabilité quant à leur contenu.",
      },
      {
        heading: "5. Droit applicable",
        body: "Le présent avis juridique est régi par les lois de l'État de Floride, États-Unis.",
      },
    ],
  },
} as const;

export default function LegalNoticePage() {
  const { locale } = useLocale();
  const content = LEGAL_NOTICE_CONTENT[locale];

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
              <h2 className="font-serif text-2xl tracking-tight text-foreground">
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
