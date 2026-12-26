import { PageShell } from "@/components/layout/page-shell";
import { HiringCtaSection } from "@/components/sections/hiring-cta-section";
import { QualificationsSection } from "@/components/sections/qualifications-section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Flight Qualifications",
  description:
    "FAA Certified Flight Instructor (CFI & CFII), Commercial Pilot (ASEL & AMEL), Instrument Rating, and aircraft flown by Angel Ndeze Maombi.",
  path: "/qualifications",
});

export default function QualificationsPage() {
  return (
    <PageShell>
      <QualificationsSection />
      <HiringCtaSection />
    </PageShell>
  );
}
