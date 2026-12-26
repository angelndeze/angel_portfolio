"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Gift,
  Globe,
  MapPin,
  Package,
  Plane,
  SlidersHorizontal,
  Star,
  Tag,
  Video,
  Zap,
} from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { HIRING_CONTENT } from "@/lib/data/services";
import type { Testimonial } from "@/lib/data/testimonials";
import {
  SERVICES_PAGE_COPY,
  type FactItem,
  type RateItem,
} from "@/lib/data/services-page";
import { ServicesProfileCard } from "@/components/sections/services-profile-card";

interface ServicesDetailViewProps {
  testimonials: Testimonial[];
  initialStars: number;
}

function FactIcon({ type }: { type: FactItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0 text-muted-foreground";
  switch (type) {
    case "location":
      return <MapPin className={cls} />;
    case "clock":
      return <Zap className={cls} />;
    case "hours":
      return <Plane className={cls} />;
    case "levels":
      return <SlidersHorizontal className={cls} />;
    case "subject":
      return <BookOpen className={cls} />;
    case "language":
      return <Globe className={cls} />;
  }
}

function RateIcon({ type }: { type: RateItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0 text-muted-foreground";
  switch (type) {
    case "rate":
      return <Tag className={cls} />;
    case "gift":
      return <Gift className={cls} />;
    case "package":
      return <Package className={cls} />;
    case "policy":
      return <Calendar className={cls} />;
  }
}

export function ServicesDetailView({
  testimonials,
  initialStars,
}: ServicesDetailViewProps) {
  const { locale } = useLocale();
  const copy = SERVICES_PAGE_COPY[locale];
  const [stars, setStars] = useState(initialStars);

  const handleStarClick = async () => {
    setStars((prev) => prev + 1);
    try {
      const res = await fetch("/api/stars", { method: "POST" });
      if (res.ok) {
        const data = (await res.json()) as { stars?: number };
        if (typeof data.stars === "number") {
          setStars(data.stars);
        }
      }
    } catch {
      // Keep optimistic count if offline
    }
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12 sm:px-10 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-16 lg:col-span-8">
          {/* Title + Quick Facts */}
          <section>
            <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              {copy.title}
            </h1>

            <div className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {copy.facts.map((fact) => (
                <div key={fact.label} className="flex items-center gap-3">
                  <FactIcon type={fact.icon} />
                  <span className="text-sm text-foreground/90">
                    {fact.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* About Angel */}
          <section className="border-t border-hairline pt-12">
            <h2 className="font-serif text-3xl tracking-tight text-foreground">
              {copy.aboutHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              {copy.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Rating Banner + Reviews */}
          <section className="border-t border-hairline pt-12">
            <div className="rounded-sm bg-sky-band/65 px-6 py-8 text-center sm:px-10">
              <p className="font-serif text-5xl tabular-nums tracking-tight text-foreground">
                {stars}
              </p>
              <div className="mt-2 flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-foreground text-foreground"
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {copy.ratingTitle}
              </p>
            </div>

            <h2 className="mt-12 font-serif text-3xl tracking-tight text-foreground">
              {testimonials.length} {copy.reviewsHeading}
            </h2>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {testimonials.map((item) => (
                <article
                  key={item.author}
                  className="flex flex-col justify-between rounded-sm bg-foreground/[0.025] p-6"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-band text-xs font-semibold text-foreground">
                        {item.author.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {item.author}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.context}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-foreground text-foreground"
                      />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* About the lesson */}
          <section className="border-t border-hairline pt-12">
            <h2 className="font-serif text-3xl tracking-tight text-foreground">
              {copy.lessonHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              {copy.lessonParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Lesson location */}
          <section className="border-t border-hairline pt-12">
            <h2 className="font-serif text-3xl tracking-tight text-foreground">
              {copy.locationHeading}
            </h2>
            <div className="mt-5 flex items-start gap-3">
              <Video className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {copy.locationTitle}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {copy.locationDescription}
                </p>
                <div className="mt-5">
                  <a
                    href={HIRING_CONTENT.calendlyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-background transition-opacity hover:opacity-90"
                  >
                    <span>
                      {locale === "fr"
                        ? "Planifier un premier appel gratuit"
                        : "Schedule a first free call"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Training & Availability (Rates grid) */}
          <section className="border-t border-hairline pt-12">
            <h2 className="font-serif text-3xl tracking-tight text-foreground">
              {copy.ratesHeading}
            </h2>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {copy.rates.map((rate) => (
                <div key={rate.title} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <RateIcon type={rate.icon} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {rate.title}
                    </p>
                    <div className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                      {rate.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Right Card (stops naturally at the footer) */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <ServicesProfileCard
            stars={stars}
            reviewCount={testimonials.length}
            onStarClick={handleStarClick}
          />
        </div>
      </div>
    </div>
  );
}
