export type Locale = "en" | "fr";

export const DICTIONARY = {
  en: {
    nav: {
      about: "About",
      journey: "Journey",
      services: "Services",
      qualifications: "Qualifications",
      testimonials: "Testimonials",
      contact: "Contact",
    },
    hero: {
      role: "Professional Pilot & Flight Instructor",
      cta: "Get in touch",
    },
    services: {
      eyebrow: "Services / Flight Instruction",
      title: "Learn to fly with Angel",
      description:
        "Personalized flight instruction in Crystal River, Florida, with clear explanations and a pace that fits you.",
      cta: "Ask about flight lessons",
      howEyebrow: "How I Teach",
      howTitle: "What to expect",
      howSubtitle:
        "We'll build each lesson around your experience and what you want to learn next.",
      hiringEyebrow: "For Operators & Flight Schools",
      hiringTitle: "Available for flight instruction & commercial roles",
      hiringDescription:
        "FAA-certified CFI, CFII, and Commercial Pilot (ASEL & AMEL) authorized to work in the United States. Reach out to discuss cockpit or instruction opportunities.",
      schedule: "Schedule a call",
      resumeLabel: "Résumé (English)",
      resumeHref:
        "https://drive.google.com/uc?export=download&id=1bwZR4NCUhpF9KTunbkJjixUsJhLEnQSi",
    },
    footer: {
      saveContact: "Save / Share Contact",
      schedule: "Schedule a call",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      journey: "Parcours",
      services: "Services",
      qualifications: "Qualifications",
      testimonials: "Témoignages",
      contact: "Contact",
    },
    hero: {
      role: "Pilote Professionnelle & Instructrice de Vol",
      cta: "Prendre contact",
    },
    services: {
      eyebrow: "Services / Instruction de Vol",
      title: "Apprenez à voler avec Angel",
      description:
        "Une instruction de vol personnalisée à Crystal River, en Floride, avec des explications claires et un rythme adapté.",
      cta: "Demander des cours de vol",
      howEyebrow: "Ma Méthode",
      howTitle: "À quoi s'attendre",
      howSubtitle:
        "Chaque leçon est construite autour de votre expérience et de vos objectifs.",
      hiringEyebrow: "Pour Opérateurs & Écoles de Vol",
      hiringTitle: "Disponible pour l'instruction et les vols commerciaux",
      hiringDescription:
        "Instructrice certifiée FAA (CFI, CFII) et Pilote Commerciale (ASEL & AMEL), autorisée à travailler aux États-Unis.",
      schedule: "Planifier un appel",
      resumeLabel: "CV (Français)",
      resumeHref:
        "https://drive.google.com/uc?export=download&id=1BGIHtIoUInRUoijAnp3mGgdm2Al6_rAg",
    },
    footer: {
      saveContact: "Enregistrer / Partager le contact",
      schedule: "Planifier un appel",
    },
  },
} as const;
