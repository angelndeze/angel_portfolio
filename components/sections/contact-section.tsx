import { ArrowUpRight } from "lucide-react";
import { getProfileData } from "@/lib/data/profile";

const DEFAULT_CALENDLY = "https://calendly.com/angelndeze9/30min";

export async function ContactSection() {
  const { contact } = await getProfileData();
  const calendlyUrl = contact.calendly ?? DEFAULT_CALENDLY;

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl border-t border-hairline px-6 py-16 sm:px-10 sm:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            Contact
          </p>
          <h2 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
            Get in touch
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            For flight instruction inquiries, training questions, or speaking
            requests, schedule a 30-minute call or reach out by email.
          </p>
        </div>

        <div className="rounded-sm bg-sky-band p-8 sm:p-10 lg:col-span-6">
          <div className="space-y-8">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
                Schedule
              </p>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 font-serif text-2xl text-foreground underline underline-offset-8 decoration-1 transition-opacity hover:opacity-75 sm:text-3xl"
              >
                <span>Book a 30-min call</span>
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>

            <div className="border-t border-foreground/10 pt-6">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 inline-flex items-center gap-2 text-base font-medium text-foreground underline underline-offset-4 decoration-1 transition-opacity hover:opacity-75"
              >
                <span>{contact.email}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="border-t border-foreground/10 pt-6">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
                Base
              </p>
              <p className="mt-2 text-base font-medium text-foreground">
                {contact.location} ({contact.airportCode})
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
