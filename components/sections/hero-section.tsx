import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { HeroAircraft } from "@/components/sections/hero-aircraft";
import { SITE_CONFIG } from "@/lib/data/site";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-[#9EC3E6] via-[#C6DFF4] to-[#faf6ee]/10">
      <Navbar variant="overlay" />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-6 pb-10 pt-14 sm:px-10 sm:pt-20 lg:pt-24">
        <div className="grid items-center pt-12 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-serif text-6xl leading-[0.95] tracking-tight text-foreground sm:text-7xl lg:text-[7.25rem]">
              Angel Ndeze
              <br />
              Maombi
            </h1>

            <p className="mt-6 text-base text-muted-foreground sm:text-lg">
              {SITE_CONFIG.role}
            </p>

            <div className="mt-8">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-background px-6 py-3.5 text-sm font-medium text-foreground transition-transform hover:scale-[1.02]"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <HeroAircraft />
          </div>
        </div>
      </div>
    </section>
  );
}
