"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HighlightPill } from "@/components/ui/HighlightPill";
import { siteContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function PurposeStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const { statementPrefix, highlightPhrase, statementSuffix, rows } =
    siteContent.purposeStats;

  const prefixWords = statementPrefix.split(/\s+/).filter(Boolean);

  // Hide any stat row whose value is still TODO instead of showing 0
  const visibleRows = rows.filter(
    (row) =>
      row.numericValue !== null &&
      !row.value.trim().toUpperCase().startsWith("TODO")
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Word-by-word scroll reveal
        const words = sectionRef.current?.querySelectorAll("[data-word]");
        if (words?.length) {
          gsap.fromTo(
            words,
            { opacity: 0.18, y: 10 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current?.querySelector("[data-statement]"),
                start: "top 82%",
                end: "bottom 55%",
                scrub: 0.4,
              },
            }
          );
        }

        // 2. Stat rows: divider scaleX + count-up numbers
        const rowEls =
          sectionRef.current?.querySelectorAll<HTMLElement>("[data-stat-row]");
        rowEls?.forEach((rowEl) => {
          const divider = rowEl.querySelector("[data-stat-divider]");
          const numberEl = rowEl.querySelector<HTMLElement>("[data-stat-number]");
          const target = Number(numberEl?.dataset.target ?? 0);
          const suffix = numberEl?.dataset.suffix ?? "";

          if (divider) {
            gsap.fromTo(
              divider,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: rowEl,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          }

          if (numberEl && target > 0) {
            const counter = { val: 0 };
            gsap.to(counter, {
              val: target,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: {
                trigger: rowEl,
                start: "top 86%",
                once: true,
              },
              onUpdate: () => {
                numberEl.textContent = `${Math.round(
                  counter.val
                ).toLocaleString()}${suffix}`;
              },
            });
          }
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label={`${statementPrefix} ${highlightPhrase}${statementSuffix}`}
      className="relative py-24 md:py-32 bg-[#0B3B24] text-white overflow-hidden"
    >
      {/* Ambient emerald & warm mesh glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(52,211,153,0.22)_0%,transparent_45%),radial-gradient(circle_at_80%_75%,rgba(234,122,46,0.18)_0%,transparent_42%)]"
      />

      {/* 3D Spinning CSS Orbital Rings */}
      <div
        aria-hidden="true"
        style={{ perspective: "900px" }}
        className="pointer-events-none absolute inset-x-0 top-10 flex items-center justify-center"
      >
        <div className="h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full border border-emerald-400/30 animate-orbit-3d" />
        <div className="absolute h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-orange-300/25 animate-orbit-3d-reverse" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Word-by-word editorial statement */}
        <div
          data-statement
          className="mx-auto max-w-4xl text-center"
        >
          <p className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.06] tracking-tight text-white">
            {prefixWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-word
                className="inline-block mr-[0.22em]"
              >
                {word}
              </span>
            ))}
            <span data-word className="inline-block">
              <HighlightPill text={highlightPhrase} tone="mint" />
            </span>
            <span data-word className="inline-block">
              {statementSuffix}
            </span>
          </p>
        </div>

        {/* Stat Rows (dark-glass contrast band) */}
        {visibleRows.length > 0 && (
          <div className="mt-16 md:mt-20">
            {visibleRows.map((row) => (
              <div key={row.id} data-stat-row className="relative py-7 md:py-9">
                <div
                  data-stat-divider
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left bg-emerald-300/25"
                />

                <div className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-3 md:gap-6">
                  <div className="md:col-span-5 flex items-baseline gap-3">
                    <span
                      data-stat-number
                      data-target={row.numericValue ?? 0}
                      data-suffix={row.suffix}
                      className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#FB923C] tabular-nums"
                    >
                      {row.value}
                    </span>
                    {row.tag && (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-400/15 px-3 py-0.5 text-xs font-semibold text-emerald-200">
                        {row.tag}
                      </span>
                    )}
                  </div>

                  <p className="md:col-span-7 text-sm sm:text-base font-medium uppercase tracking-[0.08em] text-emerald-50/85 md:text-right">
                    {row.label}
                  </p>
                </div>
              </div>
            ))}
            <div
              aria-hidden="true"
              className="h-px w-full bg-emerald-300/25"
            />
          </div>
        )}
      </div>
    </section>
  );
}
