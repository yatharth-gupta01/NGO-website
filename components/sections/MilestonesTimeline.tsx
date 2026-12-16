"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { siteContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function MilestonesTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Draw vertical timeline line as user scrolls (GPU-only scaleY)
        if (lineRef.current && containerRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.4,
              },
            }
          );
        }
      });

      // Desktop (>= 768px): entries fade in alternately from left / right
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const entries =
          containerRef.current?.querySelectorAll<HTMLElement>("[data-milestone-entry]");
        entries?.forEach((entry, idx) => {
          const fromX = idx % 2 === 0 ? -32 : 32;
          gsap.from(entry, {
            x: fromX,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: entry,
              start: "top 85%",
              once: true,
            },
          });
        });
      });

      // Mobile (< 768px): simple vertical fade-in
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const entries =
          containerRef.current?.querySelectorAll<HTMLElement>("[data-milestone-entry]");
        entries?.forEach((entry) => {
          gsap.from(entry, {
            y: 22,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: {
              trigger: entry,
              start: "top 88%",
              once: true,
            },
          });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative mx-auto max-w-5xl py-8">
      {/* Background track */}
      <div
        aria-hidden="true"
        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 bg-brand-border-subtle"
      />

      {/* Animated scroll-drawn line */}
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 origin-top bg-brand-emerald will-change-transform"
      />

      <div className="space-y-10 md:space-y-14">
        {siteContent.milestones.map((item, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <div
              key={item.id}
              data-milestone-entry
              className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center pl-12 md:pl-0"
            >
              {/* Node dot */}
              <span
                aria-hidden="true"
                className="absolute left-4 md:left-1/2 top-6 md:top-1/2 h-3.5 w-3.5 -translate-x-1/2 md:-translate-y-1/2 rounded-full border-2 border-white bg-brand-warm shadow-sm"
              />

              <div
                className={`${
                  isLeft ? "md:col-start-1 md:text-right" : "md:col-start-2 md:text-left"
                }`}
              >
                <div className="rounded-card border border-brand-border-subtle bg-brand-base p-6 shadow-card">
                  <span className="inline-flex rounded-full bg-brand-mint-wash border border-brand-border-mint px-3 py-0.5 text-xs font-semibold text-brand-forest">
                    {item.year}
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brand-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-brand-ink-body">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
