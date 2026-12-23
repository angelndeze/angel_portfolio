import { getProfileData } from "@/lib/data/profile";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { TestimonialsCarousel } from "@/components/sections/testimonials-carousel";

export async function TestimonialsSection() {
  const data = await getProfileData();
  const items =
    data.testimonials && data.testimonials.length > 0
      ? data.testimonials
      : TESTIMONIALS;

  return (
    <section
      id="testimonials"
      className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-28"
    >
      <TestimonialsCarousel items={items} />
    </section>
  );
}
