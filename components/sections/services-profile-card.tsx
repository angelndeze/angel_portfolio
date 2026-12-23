"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { SERVICES_PAGE_COPY } from "@/lib/data/services-page";
import { ServicesShareDialog } from "@/components/sections/services-share-dialog";

interface ServicesProfileCardProps {
  stars: number;
  reviewCount: number;
  onStarClick: () => void;
}

export function ServicesProfileCard({
  stars,
  reviewCount,
  onStarClick,
}: ServicesProfileCardProps) {
  const { locale } = useLocale();
  const copy = SERVICES_PAGE_COPY[locale].card;
  const [liked, setLiked] = useState(false);

  return (
    <aside className="relative rounded-2xl border border-hairline bg-background p-5 shadow-[0_12px_36px_rgba(15,33,46,0.06)] sm:p-6">
      <div className="absolute right-4 top-4 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label={locale === "fr" ? "Enregistrer" : "Favorite"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-sky-band/60 hover:text-foreground"
        >
          <Heart
            className={`h-4 w-4 ${
              liked ? "fill-foreground text-foreground" : ""
            }`}
          />
        </button>
        <ServicesShareDialog />
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="relative h-32 w-32 overflow-hidden rounded-3xl bg-sky-band">
          <Image
            src="/images/angel-airfield.png"
            alt={copy.name}
            fill
            className="object-cover"
          />
        </div>

        <h2 className="mt-4 font-serif text-3xl tracking-tight text-foreground">
          {copy.name}
        </h2>

        <button
          type="button"
          onClick={onStarClick}
          aria-label={locale === "fr" ? "Ajouter une étoile" : "Give a star"}
          className="mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium text-foreground transition-colors hover:bg-sky-band/60 active:scale-95"
        >
          <Star className="h-4 w-4 fill-foreground text-foreground" />
          <span className="tabular-nums">{stars}</span>
          <span className="tabular-nums text-muted-foreground">
            ({reviewCount} {locale === "fr" ? "avis" : "reviews"})
          </span>
        </button>
      </div>

      <div className="mt-5 flex items-center justify-between px-1 text-sm">
        <span className="text-muted-foreground">{copy.rateLabel}</span>
        <span className="text-base font-semibold text-foreground">
          {copy.rateValue}
        </span>
      </div>

      <div className="mt-4">
        <Link
          href="/start-flying"
          className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          {locale === "fr" ? "Contacter" : "Contact"}
        </Link>
      </div>

      <p className="mt-3.5 text-center text-xs font-medium text-muted-foreground">
        {copy.freeNote}
      </p>
    </aside>
  );
}
