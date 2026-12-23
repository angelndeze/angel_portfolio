"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { SITE_CONFIG } from "@/lib/data/site";

interface NavbarProps {
  variant?: "default" | "overlay";
}

export function Navbar({ variant = "default" }: NavbarProps) {
  const pathname = usePathname();
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  const navLabels: Record<string, string> = {
    "/about": t.nav.about,
    "/journey": t.nav.journey,
    "/services": t.nav.services,
    "/qualifications": t.nav.qualifications,
    "/testimonials": t.nav.testimonials,
    "/contact": t.nav.contact,
  };
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (y <= 40) {
        setVisible(true);
      } else if (y > lastScrollY.current + 6) {
        setVisible(false);
        setOpen(false);
      } else if (y < lastScrollY.current - 6) {
        setVisible(true);
      }

      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOverlay = variant === "overlay";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-transform duration-300 ease-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      } ${isOverlay ? "bg-transparent" : "bg-background/10"}`}
    >
      <div className="mx-auto max-w-8xl px-6 sm:px-10">
        <div
          className={`flex h-20 items-center justify-between border-b ${
            isOverlay && !scrolled ? "border-foreground/15" : "border-hairline"
          }`}
        >
          <Link
            href="/"
            className="text-xs font-semibold tracking-[0.14em] uppercase text-foreground transition-opacity hover:opacity-70"
          >
            {SITE_CONFIG.name}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {SITE_CONFIG.nav.map((item) => {
              const isActive = pathname === item.href;
              const isToHide = "/testimonials" === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-colors ${isActive
                      ? "text-foreground underline underline-offset-8 decoration-1"
                      : "text-muted-foreground hover:text-foreground"
                    } ${isToHide ? "hidden" : ""}`}
                >
                  {navLabels[item.href] ?? item.label}
                </Link>
              );
            })}
            <Link
              href="/start-flying"
              className="rounded-full bg-white p-1 pl-4 pr-4 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
            >
              Start Flying
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center text-foreground md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav
            aria-label="Mobile"
            className="flex flex-col gap-4 border-b border-hairline bg-background py-6 md:hidden"
          >
            {SITE_CONFIG.nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`text-base transition-colors ${
                    isActive
                      ? "font-medium text-foreground underline underline-offset-4"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {navLabels[item.href] ?? item.label}
                </Link>
              );
            })}
            <Link
              href="/start-flying"
              onClick={() => setOpen(false)}
              className="mt-2 w-fit rounded-full bg-white p-1 pl-4 pr-4 text-sm font-semibold text-foreground"
            >
              Start Flying
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
