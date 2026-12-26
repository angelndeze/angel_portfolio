import { PageShell } from "@/components/layout/page-shell";
import { HiringCtaSection } from "@/components/sections/hiring-cta-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Testimonials",
  description:
    "Read what student pilots and fellow aviators say about training and flying with Angel Ndeze Maombi.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <PageShell>
      <TestimonialsSection />
      <HiringCtaSection />
    </PageShell>
  );
}
