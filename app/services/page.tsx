import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { ScrollPlaneBackdrop } from "@/components/layout/scroll-plane-backdrop";
import { ServicesDetailView } from "@/components/sections/services-detail-view";
import { getProfileData } from "@/lib/data/profile";
import { getProfileStars } from "@/lib/db/stars";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Flight Instruction & Services",
  description:
    "Personalized CFI & CFII flight instruction at Crystal River Airport (KCGC) and online 1-on-1 ground coaching in English and French.",
  path: "/services",
});

async function ServicesLoader() {
  const [data, initialStars] = await Promise.all([
    getProfileData(),
    getProfileStars(),
  ]);

  const testimonials =
    data.testimonials && data.testimonials.length > 0
      ? data.testimonials
      : TESTIMONIALS;

  return (
    <ServicesDetailView
      testimonials={testimonials}
      initialStars={initialStars}
    />
  );
}

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen">
      <ScrollPlaneBackdrop showFromTop />
      <PageShell>
        <Suspense
          fallback={
            <div className="mx-auto w-full max-w-6xl px-6 py-16 text-sm text-muted-foreground sm:px-10">
              Loading...
            </div>
          }
        >
          <ServicesLoader />
        </Suspense>
      </PageShell>
    </div>
  );
}
