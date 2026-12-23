"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import {
  HIRING_CONTENT,
  SERVICES_CONTENT,
  TEACHING_STEPS,
} from "@/lib/data/services";

export function ServicesSection() {
  const { t } = useLocale();

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
            {t.services.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            {t.services.description}
          </p>
          <div className="mt-8">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <span>{t.services.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-sky-band">
            <Image
              src={SERVICES_CONTENT.image}
              alt={SERVICES_CONTENT.imageAlt}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
              {t.services.howEyebrow}
            </p>
            <h3 className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
              {t.services.howTitle}
            </h3>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground lg:col-span-5">
            {t.services.howSubtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 rounded-sm bg-sky-band/70 px-6 py-9 sm:grid-cols-3 sm:px-10 sm:py-12">
          {TEACHING_STEPS.map((item) => (
            <div key={item.step}>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
                {item.step} / {item.phase}
              </p>
              <h4 className="mt-3 font-serif text-2xl tracking-tight text-foreground sm:text-3xl">
                {item.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 rounded-sm bg-foreground/[0.025] p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
              {t.services.hiringEyebrow}
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
              {t.services.hiringTitle}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {t.services.hiringDescription}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <a
              href={HIRING_CONTENT.calendlyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between rounded-sm bg-foreground px-6 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <span>{t.services.schedule}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={t.services.resumeHref}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between rounded-sm bg-sky-band/70 px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-sky-band"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span>{t.services.resumeLabel}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
