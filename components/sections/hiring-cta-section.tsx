"use client";

import { ArrowUpRight, FileText } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { HIRING_CONTENT } from "@/lib/data/services";

export function HiringCtaSection() {
  const { t } = useLocale();

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 sm:pb-28">
      <div className="rounded-sm bg-foreground/[0.025] p-8 sm:p-12">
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
