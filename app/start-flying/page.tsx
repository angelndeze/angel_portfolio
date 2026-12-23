import { PageShell } from "@/components/layout/page-shell";
import { FlightInquiryForm } from "@/components/sections/flight-inquiry-form";
import { ContactSection } from "@/components/sections/contact-section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Start Flying",
  description:
    "Book your first flight lesson or ground coaching session with Angel Ndeze Maombi at Crystal River Airport or online.",
  path: "/start-flying",
});

export default function StartFlyingPage() {
  return (
    <PageShell>
      <FlightInquiryForm />
      <ContactSection />
    </PageShell>
  );
}
