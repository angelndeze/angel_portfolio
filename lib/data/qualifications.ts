export interface OperationalHighlight {
  code: string;
  title: string;
  description: string;
}

export interface CredentialItem {
  title: string;
  subtitle: string;
}

export interface TrainingItem {
  year: string;
  school: string;
  detail: string;
}

export const OPERATIONAL_HIGHLIGHTS: OperationalHighlight[] = [
  {
    code: "CFI · CFII",
    title: "Flight & Instrument Instruction",
    description:
      "Guiding students from pre-solo fundamentals through instrument proficiency and checkride readiness.",
  },
  {
    code: "ASEL · AMEL",
    title: "Single & Multi-Engine Commercial",
    description:
      "Experienced across single-engine trainers, complex retractable, and multi-engine piston aircraft.",
  },
  {
    code: "EFIS · IFR",
    title: "Glass Cockpit & Instrument Flight",
    description:
      "Proficient with electronic flight instrument systems, IFR procedures, and cross-country navigation.",
  },
  {
    code: "OPS · KCGC",
    title: "Flight Dispatch & Ramp Safety",
    description:
      "Operational background in fuel planning, pilot briefings, FBO support, and aviation safety.",
  },
];

export const FAA_CERTIFICATES: CredentialItem[] = [
  { title: "Certified Flight Instructor", subtitle: "Airplane (CFI)" },
  {
    title: "Commercial Pilot",
    subtitle: "Single-engine and multi-engine land (ASEL & AMEL)",
  },
  { title: "Instrument Rating", subtitle: "Airplane" },
];

export const AIRCRAFT_FLOWN: CredentialItem[] = [
  { title: "Beechcraft Duchess BE-76", subtitle: "Multi-engine piston" },
  { title: "Piper PA-28 Warrior", subtitle: "Single-engine trainer" },
  { title: "Cessna 182RG Skylane", subtitle: "Single-engine retractable" },
  { title: "Cessna 172 Skyhawk", subtitle: "Single-engine trainer" },
];

export const FLIGHT_TRAINING: TrainingItem[] = [
  {
    year: "2023",
    school: "Crystal Aero Group",
    detail: "FAA Professional Pilot Program · Florida",
  },
  {
    year: "2022",
    school: "Kenya Aeronautical College",
    detail: "Private pilot training · Nairobi",
  },
];
