import { Footer } from "@/components/layout/footer";
import { ScrollPlaneBackdrop } from "@/components/layout/scroll-plane-backdrop";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { JourneySection } from "@/components/sections/journey-section";
import { QualificationsSection } from "@/components/sections/qualifications-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ScrollPlaneBackdrop />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <QualificationsSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
