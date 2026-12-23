"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JOURNEY_SUMMARY } from "@/lib/data/journey";

const ABOUT_CHAPTERS = [
  {
    step: "01",
    location: "Goma, DRC",
    quote:
      "Growing up in Goma, I would watch planes fly over our home near the airport, dreaming that one day I would be in the cockpit.",
    body: "That childhood curiosity became a passion I refused to give up on. In 2018, the Julien Paluku aviation scholarship opened the first door.",
    image: "/images/about-goma.png",
    imageAlt: "Angel Ndeze Maombi — early inspiration in Goma",
  },
  {
    step: "02",
    location: "Nairobi, Kenya",
    quote:
      "My journey took me from Goma to Kenya, with financial challenges and unexpected pauses along the way.",
    body: "There were moments when I had to stop and start again, but I never let go of the dream. At Kenya Aeronautical College, I earned my Private Pilot License.",
    image: "/images/about-nairobi.png",
    imageAlt: "Angel Ndeze Maombi during flight training in Nairobi",
  },
  {
    step: "03",
    location: "Crystal River, Florida",
    quote:
      "Today, I'm a commercial pilot and flight instructor—grateful for how far I've come.",
    body: "I continued training at Crystal Aero Group to earn my FAA commercial and instructor ratings, and now I help others believe their own dreams of flying are possible.",
    image: "/images/about-florida.png",
    imageAlt: "Angel Ndeze Maombi standing beside an aircraft wing in Florida",
  },
] as const;

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_CHAPTERS.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const current = ABOUT_CHAPTERS[activeIndex];

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
            From Goma to
            <br />
            the flight deck
          </h2>

          <div
            key={current.step}
            className="mt-8 min-h-[210px] animate-in fade-in duration-700"
          >
            <p className="font-serif text-2xl leading-snug text-foreground/90 sm:text-[1.65rem]">
              &ldquo;{current.quote}&rdquo;
            </p>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              {current.body}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            {ABOUT_CHAPTERS.map((chapter, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={chapter.step}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show chapter ${chapter.step}: ${chapter.location}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    isActive
                      ? "w-8 bg-foreground"
                      : "w-2.5 bg-foreground/20 hover:bg-foreground/40"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-sky-band">
            {ABOUT_CHAPTERS.map((chapter, index) => (
              <Image
                key={chapter.image}
                src={chapter.image}
                alt={chapter.imageAlt}
                fill
                className={`object-cover transition-opacity duration-700 ease-out ${
                  index === activeIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>Angel Ndeze Maombi</span>
            <span className="tracking-[0.12em] uppercase">
              {current.location}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-16 rounded-sm bg-sky-band/70 px-6 py-7 sm:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid flex-1 gap-6 sm:grid-cols-4">
            {JOURNEY_SUMMARY.map((item, index) => (
              <div
                key={item.step}
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-[11px] tracking-[0.14em] text-muted-foreground">
                    {item.step}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    {item.location}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>
                {index < JOURNEY_SUMMARY.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground/60 sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
