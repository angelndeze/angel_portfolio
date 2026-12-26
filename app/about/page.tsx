import { PageShell } from "@/components/layout/page-shell";
import { AboutSection } from "@/components/sections/about-section";
import { HiringCtaSection } from "@/components/sections/hiring-cta-section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "From Goma, DRC to Kenya and Crystal River, Florida — learn about Angel Ndeze Maombi's path to becoming an FAA commercial pilot and flight instructor.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell>
      <AboutSection />
      <HiringCtaSection />
    </PageShell>
  );
}
