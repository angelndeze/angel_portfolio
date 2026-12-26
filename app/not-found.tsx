"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { useLocale } from "@/components/providers/locale-provider";

export default function NotFound() {
  const { locale } = useLocale();
  const isFr = locale === "fr";

  return (
    <PageShell>
      <section className="mx-auto flex max-w-2xl flex-col items-start py-16 sm:py-24">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
          404 · {isFr ? "Hors trajectoire" : "Off course"}
        </p>

        <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
          {isFr ? "Page introuvable" : "Page not found"}
        </h1>

        <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
          {isFr
            ? "La page que vous recherchez a peut-être été déplacée ou n'existe plus. Revenons sur le bon cap."
            : "The page you are looking for may have been moved or no longer exists. Let's get you back on course."}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{isFr ? "Retour à l'accueil" : "Back to home"}</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-full bg-sky-band/70 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-sky-band"
          >
            <span>
              {isFr ? "Instruction de vol" : "Flight instruction"}
            </span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
