"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface HighlightPillProps {
  text: string;
  tone?: "mint" | "warm" | "emerald";
  className?: string;
}

const toneClasses = {
  mint: {
    pill: "bg-brand-mint-glow text-brand-ink-primary border border-brand-border-mint",
    ring: "bg-brand-mint/35",
  },
  warm: {
    pill: "bg-brand-warm text-white border border-brand-warm",
    ring: "bg-brand-warm/30",
  },
  emerald: {
    pill: "bg-brand-emerald text-white border border-brand-emerald",
    ring: "bg-brand-emerald/30",
  },
};

export function HighlightPill({
  text,
  tone = "mint",
  className = "",
}: HighlightPillProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ring = containerRef.current?.querySelector("[data-pulse-ring]");
        if (!ring) return;

        gsap.fromTo(
          ring,
          { scale: 0.96, opacity: 0.65 },
          {
            scale: 1.18,
            opacity: 0,
            duration: 1.8,
            repeat: -1,
            ease: "sine.out",
          }
        );
      });
    },
    { scope: containerRef }
  );

  const styles = toneClasses[tone];

  return (
    <span
      ref={containerRef}
      className={`relative inline-flex items-center justify-center align-baseline mx-1 ${className}`}
    >
      <span
        data-pulse-ring
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full ${styles.ring}`}
      />
      <span
        className={`relative z-10 inline-block rounded-full px-3.5 py-0.5 font-semibold tracking-tight ${styles.pill}`}
      >
        {text}
      </span>
    </span>
  );
}
