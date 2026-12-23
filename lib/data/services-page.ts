import type { Locale } from "@/lib/i18n";

export interface FactItem {
  icon: "location" | "clock" | "hours" | "levels" | "subject" | "language";
  label: string;
}

export interface RateItem {
  icon: "rate" | "gift" | "package" | "policy";
  title: string;
  lines: string[];
}

export const SERVICES_PAGE_COPY: Record<
  Locale,
  {
    title: string;
    facts: FactItem[];
    aboutHeading: string;
    aboutParagraphs: string[];
    ratingTitle: string;
    reviewsHeading: string;
    lessonHeading: string;
    lessonParagraphs: string[];
    locationHeading: string;
    locationTitle: string;
    locationDescription: string;
    ratesHeading: string;
    rates: RateItem[];
    card: {
      name: string;
      subtitle: string;
      rating: string;
      rateLabel: string;
      rateValue: string;
      baseLabel: string;
      baseValue: string;
      startCta: string;
      scheduleCta: string;
      freeNote: string;
    };
  }
> = {
  en: {
    title:
      "Certified Flight Instructor (CFI & CFII) — Personalized training to help gain confidence and knowledge",
    facts: [
      { icon: "location", label: "Crystal River, FL & Online" },
      { icon: "clock", label: "Replies within a few hours" },
      { icon: "hours", label: "FAA CFI, CFII & Commercial" },
      { icon: "levels", label: "All Levels" },
      { icon: "subject", label: "Aviation & Flight Instruction" },
      { icon: "language", label: "English & French" },
    ],
    aboutHeading: "About Angel",
    aboutParagraphs: [
      "I am an FAA Certified Flight Instructor (CFI & CFII) and Commercial Pilot (Single-Engine & Multi-Engine Land, Instrument) based at Crystal River Airport, Florida.",
      "My aviation journey started in Goma, DRC, continued through Private Pilot training at Kenya Aeronautical College in Nairobi, and led to completing my commercial and instructor ratings at Crystal Aero Group in Florida. I have flown Beechcraft BE76 Duchess, Piper PA-28 Warrior, Cessna 182RG Skylane, and Cessna 172 Skyhawk aircraft.",
    ],
    ratingTitle: "Students say it best. Here's what they have to say.",
    reviewsHeading: "Student reviews",
    lessonHeading: "About the lesson",
    lessonParagraphs: [
      "Every lesson is built around your current experience, pace, and training goals—whether you are taking your first discovery flight, preparing for your Private Pilot solo, or refining instrument approaches.",
      "Each session follows a clear structure: a preflight briefing to set objectives, hands-on cockpit or ground practice with calm feedback, and a post-flight debriefing so you always know what went well and what to focus on next.",
    ],
    locationHeading: "Lesson location",
    locationTitle: "In-person & Online",
    locationDescription:
      "Angel teaches in-person flight and ground lessons at Crystal River Airport (KCGC), Florida, and offers live 1-on-1 online ground instruction worldwide.",
    ratesHeading: "Rates",
    rates: [
      {
        icon: "rate",
        title: "Rate: $50/h",
        lines: ["Online: $50/h", "In-person: Crystal River (KCGC)"],
      },
      {
        icon: "gift",
        title: "Free lessons",
        lines: ["Duration: 1hr", "Introductory ground & goal review"],
      },
      {
        icon: "package",
        title: "Pack rates",
        lines: ["5h: $225", "10h: $425"],
      },
      {
        icon: "policy",
        title: "Cancellation policy",
        lines: [
          "More than 24h before: 100% refund",
          "Less than 24h before: 50% refund",
        ],
      },
    ],
    card: {
      name: "Angel Ndeze",
      subtitle: "CFI · CFII · Commercial Pilot",
      rating: "5.0",
      rateLabel: "Rate",
      rateValue: "$50/h",
      baseLabel: "Base",
      baseValue: "Crystal River, FL",
      startCta: "Start Flying",
      scheduleCta: "Schedule a 30-min call",
      freeNote: "1st lesson free",
    },
  },
  fr: {
    title:
      "Instructrice de Vol Certifiée (CFI & CFII) — Formation personnalisée pour gagner en confiance et en maîtrise",
    facts: [
      { icon: "location", label: "Crystal River, FL & En ligne" },
      { icon: "clock", label: "Répond en quelques heures" },
      { icon: "hours", label: "CFI, CFII & Pilote Commerciale FAA" },
      { icon: "levels", label: "Tous niveaux" },
      { icon: "subject", label: "Aviation & Instruction de vol" },
      { icon: "language", label: "Français & Anglais" },
    ],
    aboutHeading: "À propos d'Angel",
    aboutParagraphs: [
      "Je suis instructrice de vol certifiée par la FAA (CFI & CFII) et pilote commerciale (monomoteur et multimoteur terrestre, qualification aux instruments), basée à l'aéroport de Crystal River en Floride.",
      "Mon parcours a commencé à Goma en RDC, s'est poursuivi au Kenya Aeronautical College à Nairobi pour ma licence de pilote privé, puis à Crystal Aero Group en Floride pour mes qualifications commerciales et d'instructrice. J'ai volé sur Beechcraft BE76 Duchess, Piper PA-28 Warrior, Cessna 182RG Skylane et Cessna 172 Skyhawk.",
    ],
    ratingTitle: "Ce sont les élèves qui en parlent le mieux.",
    reviewsHeading: "Avis des élèves",
    lessonHeading: "À propos des cours",
    lessonParagraphs: [
      "Chaque séance est adaptée à votre niveau, votre rythme et vos objectifs — que vous prépariez votre premier vol solo, votre licence de pilote privé ou votre qualification aux instruments (IFR).",
      "Chaque cours suit une méthode claire : un briefing pré-vol pour fixer les objectifs, une pratique en vol ou au sol avec des explications calmes, et un débriefing structuré.",
    ],
    locationHeading: "Lieu des cours",
    locationTitle: "Présentiel & En ligne",
    locationDescription:
      "Angel dispense des cours en présentiel à Crystal River Airport (KCGC) en Floride, ainsi que des séances théoriques individuelles en ligne partout dans le monde.",
    ratesHeading: "Tarifs",
    rates: [
      {
        icon: "rate",
        title: "Tarif : 50$/h",
        lines: ["En ligne : 50$/h", "Présentiel : Crystal River (KCGC)"],
      },
      {
        icon: "gift",
        title: "Cours d'essai gratuit",
        lines: ["Durée : 1h", "Évaluation et plan de formation"],
      },
      {
        icon: "package",
        title: "Forfaits",
        lines: ["5h : 225$", "10h : 425$"],
      },
      {
        icon: "policy",
        title: "Politique d'annulation",
        lines: [
          "Plus de 24h avant : remboursement 100%",
          "Moins de 24h avant : remboursement 50%",
        ],
      },
    ],
    card: {
      name: "Angel Ndeze",
      subtitle: "CFI · CFII · Pilote Commerciale",
      rating: "5.0",
      rateLabel: "Tarif",
      rateValue: "50$/h",
      baseLabel: "Base",
      baseValue: "Crystal River, FL",
      startCta: "Commencer à voler",
      scheduleCta: "Planifier un appel (30 min)",
      freeNote: "1er cours gratuit",
    },
  },
};
