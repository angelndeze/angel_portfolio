"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { useLocale } from "@/components/providers/locale-provider";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  const { locale } = useLocale();
  const isFr = locale === "fr";

  return (
    <PageShell>
      <section className="mx-auto flex max-w-2xl flex-col items-start py-16 sm:py-24">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
          {isFr ? "Incident technique" : "Unexpected error"}
        </p>

        <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
          {isFr ? "Une erreur est survenue" : "Something went wrong"}
        </h1>

        <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
          {isFr
            ? "Un problème inattendu s'est produit lors du chargement de cette page. Vous pouvez réessayer ou revenir à l'accueil."
            : "An unexpected issue occurred while loading this page. You can try again or return home."}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{isFr ? "Réessayer" : "Try again"}</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-sky-band/70 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-sky-band"
          >
            {isFr ? "Retour à l'accueil" : "Back to home"}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
