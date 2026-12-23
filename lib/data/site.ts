export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Angel Ndeze",
  fullName: "Angel Ndeze Maombi",
  role: "Professional Pilot & Flight Instructor",
  location: "Crystal River Airport, Florida",
  email: "angelndeze9@gmail.com",
  nav: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;
