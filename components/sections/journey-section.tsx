import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  JOURNEY_MILESTONES,
  JOURNEY_SUMMARY,
  LOOKING_AHEAD,
} from "@/lib/data/journey";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24"
    >
      <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:col-span-7">
          A life in flight
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground lg:col-span-5">
          From a scholarship in Goma to teaching the next generation of pilots
          in Florida.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-sm">
        <div className="relative aspect-[16/7] w-full bg-sky-band">
          <Image
            src="/images/journey-wing.png"
            alt="Aircraft wing above clouds"
            fill
            className="object-cover"
          />
        </div>

        <div className="grid gap-4 bg-sky-band px-6 py-5 sm:grid-cols-4 sm:px-10">
          {JOURNEY_SUMMARY.map((item, index) => (
            <div
              key={item.step}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 text-sm">
                <span className="text-xs text-muted-foreground">
                  {item.step}
                </span>
                <span className="font-medium text-foreground">
                  {item.location}
                </span>
              </div>
              {index < JOURNEY_SUMMARY.length - 1 && (
                <ArrowRight className="hidden h-4 w-4 text-muted-foreground sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16">
        {JOURNEY_MILESTONES.map((milestone, index) => {
          const imageFirst = index % 2 === 1;
          return (
            <article
              key={milestone.step}
              className="grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-16"
            >
              <div
                className={`lg:col-span-5 ${
                  imageFirst ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <h3 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
                  {milestone.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {milestone.description}
                </p>
              </div>

              <div
                className={`lg:col-span-7 ${
                  imageFirst ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-sky-band">
                  <Image
                    src={milestone.image}
                    alt={milestone.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 rounded-sm bg-sky-band px-6 py-8 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
              {LOOKING_AHEAD.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
              {LOOKING_AHEAD.title}
            </h3>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground lg:col-span-5">
            {LOOKING_AHEAD.description}
          </p>
        </div>
      </div>
    </section>
  );
}
