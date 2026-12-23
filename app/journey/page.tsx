import { PageShell } from "@/components/layout/page-shell";
import { JourneySection } from "@/components/sections/journey-section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Aviation Journey",
  description:
    "Explore Angel Ndeze Maombi's aviation journey from her scholarship in Goma to private pilot training in Nairobi and flight instruction in Florida.",
  path: "/journey",
});

export default function JourneyPage() {
  return (
    <PageShell>
      <JourneySection />
    </PageShell>
  );
}
