export interface JourneyMilestone {
  step: string;
  location: string;
  period: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const JOURNEY_SUMMARY = [
  { step: "01", location: "Goma, DRC", subtitle: "Where it began" },
  { step: "02", location: "Nairobi, Kenya", subtitle: "Private pilot training" },
  { step: "03", location: "Crystal River, Florida", subtitle: "Flight instruction" },
  { step: "03", location: "Crystal River, Florida", subtitle: "Flight instruction" },
] as const;

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    step: "01",
    location: "Goma, DRC",
    period: "2018",
    title: "Where it began",
    description:
      "I grew up in Goma, where my fascination with flight began. In 2018, the Julien Paluku aviation scholarship gave me a chance to pursue it.",
    image: "/images/journey-goma.png",
    imageAlt: "View of Goma and Lake Kivu",
  },
  {
    step: "02",
    location: "Nairobi, Kenya",
    period: "2022",
    title: "Learning to fly",
    description:
      "At Kenya Aeronautical College in Nairobi, I earned my private pilot license. It was my first step toward flying professionally.",
    image: "/images/journey-cockpit.png",
    imageAlt: "Aircraft cockpit instrument panel",
  },
  {
    step: "03",
    location: "Crystal River, Florida",
    period: "2023–Present",
    title: "From pilot to flight instructor",
    description:
      "I continued training at Crystal Aero Group, earning my FAA commercial pilot and flight instructor credentials. Now I teach in Florida and want to help more aspiring pilots find their way into aviation.",
    image: "/images/journey-cessna.png",
    imageAlt: "Cessna trainer aircraft on the ramp",
  },
];

export const LOOKING_AHEAD = {
  eyebrow: "Looking Ahead",
  title: "Making room for more pilots",
  description:
    "I hope to teach in the DRC and help more students begin their own flight training.",
} as const;
