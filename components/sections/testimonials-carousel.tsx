"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/lib/data/testimonials";

interface TestimonialsCarouselProps {
  items: Testimonial[];
}

export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  if (!current) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const formatIndex = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            Words from the cockpit
          </p>
          <h2 className="mt-3 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
            Testimonials
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="mr-2 text-xs tabular-nums tracking-[0.14em] text-muted-foreground">
            {formatIndex(activeIndex + 1)} / {formatIndex(items.length)}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-foreground/[0.04] text-foreground transition-colors hover:bg-sky-band"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-foreground/[0.04] text-foreground transition-colors hover:bg-sky-band"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between rounded-sm bg-sky-band/70 p-8 sm:p-12 lg:col-span-8">
          <blockquote
            key={current.author}
            className="animate-in fade-in duration-500 font-serif text-2xl leading-snug tracking-tight text-foreground sm:text-3xl lg:text-[2.15rem]"
          >
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-10 pt-6">
            <p className="text-base font-medium text-foreground">
              {current.author}
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {current.context}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3 lg:col-span-4">
          {Array.from({ length: Math.min(3, items.length) }, (_, offset) => {
            const index =
              items.length <= 3 ? offset : (activeIndex + offset) % items.length;
            const item = items[index];
            const isActive = index === activeIndex;

            return (
              <button
                key={`${item.author}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`w-full rounded-sm px-6 py-5 text-left transition-all duration-300 ${
                  isActive
                    ? "bg-sky-band text-foreground"
                    : "bg-foreground/[0.025] text-muted-foreground hover:bg-sky-band/40 hover:text-foreground"
                }`}
              >
                <p className="text-sm font-medium text-foreground">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.context}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
