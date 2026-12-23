"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface ScrollPlaneBackdropProps {
  showFromTop?: boolean;
}

export function ScrollPlaneBackdrop({
  showFromTop = false,
}: ScrollPlaneBackdropProps) {
  const planeRef = useRef<HTMLDivElement>(null);
  const currentOpacity = useRef(0);
  const currentY = useRef(-32);
  const lastScrollY = useRef(0);
  const currentVelocity = useRef(0);
  const currentRot = useRef(180);
  const targetRot = useRef(180);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const animate = (now: number) => {
      const scrollY = window.scrollY;
      const heroH = window.innerHeight || 800;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - heroH,
        1
      );

      // Show from top if requested (e.g. Services), otherwise from About onward
      const targetOpacity =
        showFromTop || scrollY > heroH * 0.55 ? 0.16 : 0;
      currentOpacity.current += (targetOpacity - currentOpacity.current) * 0.08;

      // Page position: top (-32vh) at start, bottom (+32vh) at footer
      const startOffset = showFromTop ? 0 : heroH * 0.5;
      const progress = Math.min(
        Math.max((scrollY - startOffset) / maxScroll, 0),
        1
      );
      const targetY = -32 + progress * 64;
      currentY.current += (targetY - currentY.current) * 0.07;

      // Scroll velocity & direction for flight surge + 180deg heading
      const delta = scrollY - lastScrollY.current;
      lastScrollY.current = scrollY;
      if (delta > 2) {
        targetRot.current = 180;
      } else if (delta < -2) {
        targetRot.current = 0;
      }
      currentRot.current += (targetRot.current - currentRot.current) * 0.08;

      const targetVelocity = Math.max(Math.min(delta * 0.5, 20), -20);
      currentVelocity.current +=
        (targetVelocity - currentVelocity.current) * 0.12;

      // Gentle continuous cruise float
      const cruiseY = Math.sin(now * 0.0018) * 10;
      const scale = 2 + Math.abs(currentVelocity.current) * 0.004;

      const el = planeRef.current;
      if (el) {
        el.style.opacity = String(currentOpacity.current);
        el.style.transform = `translate3d(0, calc(${currentY.current}vh + ${cruiseY}px), 0) rotate(${currentRot.current}deg) scale(${scale})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [showFromTop]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <div
        ref={planeRef}
        className="relative aspect-[16/9] w-[72vw] max-w-[600px] will-change-transform sm:w-[48vw]"
        style={{ opacity: 0 }}
      >
        <Image
          src="/images/e8d84242-478e-4c1a-aead-886bc35cd4fa.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
