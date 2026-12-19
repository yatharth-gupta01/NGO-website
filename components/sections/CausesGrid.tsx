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

export function CausesGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const { causesSection, causes } = siteContent;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop (>= 768px): stair-staggered 3D unfold settling into grid
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = sectionRef.current?.querySelectorAll<HTMLElement>("[data-cause-card]");
        if (!cards?.length) return;

        gsap.fromTo(
          cards,
          {
            y: (idx: number) => ((idx % 3) + 1) * 44,
            rotateX: 16,
            opacity: 0,
            transformPerspective: 1000,
            transformOrigin: "center bottom",
          },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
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
                <Tilt3D maxTilt={7} className="h-full rounded-card">
                  <Link
                    href={cause.href}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-card border border-brand-border-subtle bg-brand-base p-6 shadow-card transition-all duration-fast ease-out-expo hover:border-brand-border-mint hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-btn bg-brand-mint-wash text-brand-forest border border-brand-border-mint/70">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <span className="font-display text-4xl font-bold leading-none text-brand-ink-primary/15 transition-colors duration-fast group-hover:text-brand-emerald/45">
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

                    <div className="mt-6 pt-4 border-t border-brand-border-subtle flex items-center justify-between text-sm font-semibold text-brand-forest">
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
