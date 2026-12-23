"use client";

import { PageShell } from "@/components/layout/page-shell";
import { useLocale } from "@/components/providers/locale-provider";
import { SITE_CONFIG } from "@/lib/data/site";

const PRIVACY_CONTENT = {
  en: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    updated: "Last updated: December 2026",
    intro:
      "This Privacy Policy explains how personal information is handled when you visit this portfolio website or contact Angel Ndeze Maombi for flight instruction or professional inquiries.",
    sections: [
      {
        heading: "1. Data Controller",
        body: `${SITE_CONFIG.fullName}, ${SITE_CONFIG.role}, based at ${SITE_CONFIG.location}. Contact: ${SITE_CONFIG.email}.`,
      },
      {
        heading: "2. Information We Collect",
        body: "This website does not require account registration and does not collect personal data automatically for profiling. Personal information (such as your name, email address, and message) is only collected when you voluntarily reach out by email or schedule a call.",
      },
      {
        heading: "3. Purpose of Processing",
        body: "Information you provide is used solely to respond to flight instruction inquiries, training questions, speaking requests, or commercial pilot opportunities.",
      },
      {
        heading: "4. Cookies & Analytics",
        body: "This site does not use advertising cookies or cross-site tracking. Your browser's system language preference is read locally to display content in English or French.",
      },
      {
        heading: "5. Third-Party Services",
        body: "Scheduling links (Calendly, Google Calendar), résumé downloads (Google Drive), and profile data hosting (GitHub) are governed by their respective privacy policies when you interact with them.",
      },
      {
        heading: "6. Data Retention & Your Rights",
        body: `Correspondence is kept only as long as necessary to follow up on your request. You may request access, correction, or deletion of your personal information at any time by writing to ${SITE_CONFIG.email}.`,
      },
    ],
  },
  fr: {
    eyebrow: "Mentions Légales",
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : Décembre 2026",
    intro:
      "Cette politique de confidentialité explique comment vos informations personnelles sont traitées lorsque vous consultez ce site ou contactez Angel Ndeze Maombi.",
    sections: [
      {
        heading: "1. Responsable du traitement",
        body: `${SITE_CONFIG.fullName}, Pilote Professionnelle & Instructrice de Vol, basée à ${SITE_CONFIG.location}. Contact : ${SITE_CONFIG.email}.`,
      },
      {
        heading: "2. Données collectées",
        body: "Ce site ne nécessite aucune création de compte et ne collecte pas de données personnelles à des fins de profilage. Vos données (nom, adresse e-mail, message) ne sont recueillies que lorsque vous nous contactez volontairement par e-mail ou planifiez un appel.",
      },
      {
        heading: "3. Finalité du traitement",
        body: "Les informations transmises sont utilisées uniquement pour répondre à vos demandes d'instruction de vol, de formation ou d'opportunités professionnelles.",
      },
      {
        heading: "4. Cookies et mesure d'audience",
        body: "Ce site n'utilise aucun cookie publicitaire ni traceur tiers. La langue de votre système est lue localement afin d'afficher le site en français ou en anglais.",
      },
      {
        heading: "5. Services tiers",
        body: "Les liens de prise de rendez-vous (Calendly, Google Calendar), le téléchargement de CV (Google Drive) et l'hébergement des données de profil (GitHub) sont soumis aux politiques de confidentialité de leurs éditeurs respectifs.",
      },
      {
        heading: "6. Conservation et vos droits",
        body: `Vos échanges sont conservés uniquement le temps nécessaire au suivi de votre demande. Vous pouvez demander l'accès, la rectification ou la suppression de vos données à tout moment à l'adresse ${SITE_CONFIG.email}.`,
      },
    ],
  },
} as const;

export default function PrivacyPage() {
  const { locale } = useLocale();
  const content = PRIVACY_CONTENT[locale];

  return (
    <PageShell>
      <article className="max-w-4xl mt-12">
        <h1 className="mt-4 font-serif text-5xl tracking-tight text-foreground sm:text-6xl">
          {content.title}
        </h1>
        <p className="mt-3 text-xs tracking-wide text-muted-foreground">
          {content.updated}
        </p>

        <p className="mt-8 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
          {content.intro}
        </p>

        <div className="mt-12 space-y-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl tracking-tight text-foreground">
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
