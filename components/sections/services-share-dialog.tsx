"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Share2,
  Upload,
} from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { SERVICES_PAGE_COPY } from "@/lib/data/services-page";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ServicesShareDialog() {
  const { locale } = useLocale();
  const isFr = locale === "fr";
  const copy = SERVICES_PAGE_COPY[locale];
  const [copied, setCopied] = useState(false);

  const getShareUrl = () =>
    typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = async () => {
    const url = getShareUrl();
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareText = encodeURIComponent(`${copy.card.name} — ${copy.title}`);

  const shareLinks = [
    {
      label: "LinkedIn",
      href: () =>
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          getShareUrl()
        )}`,
      icon: (
        <span className="text-xs font-bold tracking-tight">in</span>
      ),
    },
    {
      label: "Facebook",
      href: () =>
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          getShareUrl()
        )}`,
      icon: <span className="text-sm font-bold">f</span>,
    },
    {
      label: "WhatsApp",
      href: () =>
        `https://wa.me/?text=${shareText}%20${encodeURIComponent(getShareUrl())}`,
      icon: <MessageCircle className="h-4 w-4" />,
    },
    {
      label: "X",
      href: () =>
        `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(
          getShareUrl()
        )}`,
      icon: <Share2 className="h-4 w-4" />,
    },
    {
      label: isFr ? "E-mail" : "Mail",
      href: () =>
        `mailto:?subject=${shareText}&body=${encodeURIComponent(getShareUrl())}`,
      icon: <Mail className="h-4 w-4" />,
    },
  ];

  return (
    <Dialog>
      <DialogTrigger
        aria-label={isFr ? "Partager" : "Share"}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-sky-band/60 hover:text-foreground"
      >
        <Upload className="h-4 w-4" />
      </DialogTrigger>

      <DialogContent className="max-w-sm rounded-2xl border-hairline bg-background p-6 sm:p-7">
        <DialogHeader className="items-center text-center">
          <DialogTitle className="font-serif text-2xl tracking-tight text-foreground">
            {isFr ? "Partager" : "Share"}
          </DialogTitle>
        </DialogHeader>

        <div className="mt-2 flex items-center gap-3.5 rounded-xl border border-hairline p-3.5">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-sky-band">
            <Image
              src="/images/angel-airfield.png"
              alt={copy.card.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">
              {copy.card.name}
            </p>
            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {copy.title}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex flex-col items-center gap-2 text-center"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground/[0.05] text-foreground transition-colors hover:bg-sky-band">
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </span>
            <span className="text-xs text-muted-foreground">
              {copied
                ? isFr
                  ? "Copié"
                  : "Copied"
                : isFr
                ? "Copier"
                : "Copy"}
            </span>
          </button>

          {shareLinks.map((item) => (
            <a
              key={item.label}
              href={item.href()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground/[0.05] text-foreground transition-colors hover:bg-sky-band">
                {item.icon}
              </span>
              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
