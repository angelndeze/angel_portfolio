"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export function HeroAircraft() {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateTarget = () => {
      const heroHeight = window.innerHeight || 800;
      targetProgress.current = Math.min(
        Math.max(window.scrollY / heroHeight, 0),
        1
      );
    };

    const animate = () => {
      const diff = targetProgress.current - currentProgress.current;
      const ease = diff < 0 ? 0.05 : 0.09;
      currentProgress.current += diff * ease;

      const p = currentProgress.current;
      const el = containerRef.current;

      if (el) {
        const isMobile = window.innerWidth < 768;
        const startX = isMobile ? 18 : 0; // mobile-first: start from right edge
        const travelX = isMobile ? 48 : 36;
        const tx = startX - p * travelX; // vw: right to left
        const ty = -p * 26; // vh: bottom to top
        const rotY = -6 + p * 12;
        const rotX = 3 - p * 6;
        const scale = 0.72 + p * 0.28; // starts small (0.72), grows to normal (1.0)

        el.style.transform = `perspective(1000px) translate3d(${tx}vw, ${ty}vh, 0) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full will-change-transform"
      style={{
        transform:
          "perspective(1000px) translate3d(18vw, 0, 0) rotateY(-6deg) rotateX(3deg) scale(0.72)",
      }}
    >
      <Image
        src="/images/hero-aircraft.png"
        alt="Single-engine Cessna aircraft in flight"
        fill
        priority
        className="object-contain drop-shadow-[0_24px_32px_rgba(15,33,46,0.16)]"
      />
    </div>
  );
}
