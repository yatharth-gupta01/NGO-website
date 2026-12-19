"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Leaf,
  PawPrint,
  Sparkles,
  Sprout,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { siteContent, type CauseSummary } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const causeIcons: Record<CauseSummary["slug"], typeof HeartHandshake> = {
  sewa: HeartHandshake,
  bachpanshala: BookOpen,
  jeev: PawPrint,
  udaan: Sparkles,
  prakriti: Leaf,
  vikas: Sprout,
};

const causeAccentBars: Record<CauseSummary["slug"], string> = {
  sewa: "from-[#EA7A2E] to-[#FB923C]",
  bachpanshala: "from-[#10B981] to-[#34D399]",
  jeev: "from-[#D97706] to-[#FBBF24]",
  udaan: "from-[#DB2777] to-[#F472B6]",
  prakriti: "from-[#15803D] to-[#4ADE80]",
  vikas: "from-[#0284C7] to-[#38BDF8]",
};

export function CausesGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const { causesSection, causes } = siteContent;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop (>= 768px): dramatic stair-staggered 3D unfold settling into grid
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = sectionRef.current?.querySelectorAll<HTMLElement>("[data-cause-card]");
        if (!cards?.length) return;

        gsap.fromTo(
          cards,
          {
            y: (idx: number) => ((idx % 3) + 1) * 52,
            rotateX: 24,
            opacity: 0,
            transformPerspective: 1000,
            transformOrigin: "center bottom",
          },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      });

      // Mobile (< 768px): crisp stacked 3D reveal
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = sectionRef.current?.querySelectorAll<HTMLElement>("[data-cause-card]");
        if (!cards?.length) return;

        cards.forEach((card) => {
          gsap.fromTo(
            card,
            {
              y: 30,
              rotateX: 12,
              opacity: 0,
              transformPerspective: 900,
              transformOrigin: "center bottom",
            },
            {
              y: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                once: true,
              },
            }
          );
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="causes-heading"
      className="relative py-20 md:py-28 bg-gradient-to-b from-brand-base via-brand-mint-wash/35 to-brand-base"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeading
          label={causesSection.label}
          heading={causesSection.heading}
          accent={causesSection.accent}
        />

        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {causes.map((cause, idx) => {
            const Icon = causeIcons[cause.slug];
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div key={cause.slug} data-cause-card className="h-full">
                <Tilt3D maxTilt={11} perspective={900} className="h-full rounded-card">
                  <Link
                    href={cause.href}
                    style={{ transformStyle: "preserve-3d" }}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-card border border-brand-border-subtle bg-gradient-to-br from-white via-white to-brand-mint-wash/60 p-6 shadow-[0_14px_34px_-12px_rgba(11,59,36,0.12)] transition-all duration-fast ease-out-expo hover:border-brand-emerald/60 hover:shadow-[0_24px_50px_-14px_rgba(16,185,129,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
                  >
                    {/* Color-coded top identity stripe */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${causeAccentBars[cause.slug]}`}
                    />
                    <div style={{ transform: "translateZ(26px)" }}>
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-btn bg-gradient-to-br from-brand-mint-wash to-brand-mint-glow text-brand-forest border border-brand-border-mint shadow-sm transition-transform duration-fast group-hover:scale-110">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <span className="font-display text-5xl font-extrabold leading-none text-brand-ink-primary/15 transition-colors duration-fast group-hover:text-brand-emerald/55">
                          {num}
                        </span>
                      </div>

                      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-warm">
                        {cause.category}
                      </p>

                      <h3 className="mt-1.5 font-display text-3xl font-bold uppercase tracking-tight text-brand-ink-primary">
                        {cause.name}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-brand-ink-body [overflow-wrap:anywhere]">
                        {cause.description}
                      </p>
                    </div>

                    <div
                      style={{ transform: "translateZ(18px)" }}
                      className="mt-6 pt-4 border-t border-brand-border-subtle flex items-center justify-between text-sm font-semibold text-brand-forest"
                    >
                      <span>{causesSection.ctaLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-fast ease-out-expo group-hover:translate-x-1.5"
                      />
                    </div>
                  </Link>
                </Tilt3D>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
