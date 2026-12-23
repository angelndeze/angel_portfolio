export interface TeachingStep {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export const SERVICES_CONTENT = {
  eyebrow: "Services / Flight Instruction",
  title: "Learn to fly with Angel",
  description:
    "Personalized flight instruction in Crystal River, Florida, with clear explanations and a pace that fits you.",
  ctaLabel: "Ask about flight lessons",
  ctaHref: "/contact",
  image: "/images/services-cockpit.png",
  imageAlt: "Open cockpit door of a single-engine trainer aircraft",
} as const;

export const TEACHING_STEPS: TeachingStep[] = [
  {
    step: "01",
    phase: "Brief",
    title: "Set a goal",
    description:
      "We'll talk through what we'll practice and what you can expect.",
  },
  {
    step: "02",
    phase: "Fly",
    title: "Practice together",
    description:
      "You'll build skill in the cockpit with guidance and feedback.",
  },
  {
    step: "03",
    phase: "Debrief",
    title: "Review the flight",
    description:
      "We'll go over what went well and what to work on next.",
  },
];

export const HIRING_CONTENT = {
  eyebrow: "For Operators & Flight Schools",
  title: "Available for flight instruction & commercial roles",
  description:
    "FAA-certified CFI, CFII, and Commercial Pilot (ASEL & AMEL) authorized to work in the United States. Reach out to discuss cockpit or instruction opportunities.",
  calendlyHref: "https://calendly.com/angelndeze9/30min",
  resumes: [
    {
      label: "Résumé (English)",
      href: "https://drive.google.com/uc?export=download&id=1bwZR4NCUhpF9KTunbkJjixUsJhLEnQSi",
    },
    {
      label: "CV (Français)",
      href: "https://drive.google.com/uc?export=download&id=1BGIHtIoUInRUoijAnp3mGgdm2Al6_rAg",
    },
  ],
} as const;
