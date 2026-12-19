"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  label?: string;
  heading: string;
  accent?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  heading,
  accent,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = containerRef.current?.querySelectorAll("[data-reveal-line]");
        if (!lines?.length) return;

        gsap.from(lines, {
          yPercent: 100,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div ref={containerRef} className={`max-w-3xl ${alignment} ${className}`}>
      {label && (
        <div className="overflow-hidden mb-3">
          <p
            data-reveal-line
            className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-[0.14em] text-brand-emerald"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-brand-warm"
            />
            {label}
          </p>
        </div>
      )}

      <div className="overflow-hidden">
        <h2
          data-reveal-line
          className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.98] tracking-tight text-brand-ink-primary"
        >
          {heading}{" "}
          {accent && <span className="text-brand-forest">{accent}</span>}
        </h2>
      </div>
    </div>
  );
}
