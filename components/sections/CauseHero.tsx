"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import type { CauseSummary } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

interface CauseHeroProps {
  cause: CauseSummary;
}

export function CauseHero({ cause }: CauseHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaStageRef = useRef<HTMLDivElement>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = sectionRef.current?.querySelectorAll("[data-cause-headline]");
        if (lines?.length) {
          gsap.from(lines, {
            yPercent: 100,
            opacity: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
          });
        }
      });

      // Let headline scroll up naturally, then pin the FULL centered photo frame & smoothly zoom
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!mediaStageRef.current || !mediaFrameRef.current) return;
        const isDesktop = window.innerWidth >= 768;

        gsap.fromTo(
          mediaFrameRef.current,
          { rotateX: 12, scale: 0.94 },
          {
            rotateX: 0,
            scale: 1.0,
            ease: "none",
            transformOrigin: "center center",
            scrollTrigger: {
              trigger: mediaStageRef.current,
              start: "center center",
              end: isDesktop ? "+=50%" : "+=35%",
              pin: true,
              pinSpacing: true,
              scrub: 0.45,
              anticipatePin: 1,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label={cause.name}
      className="relative z-10 min-h-[88vh] md:min-h-screen overflow-hidden bg-gradient-to-b from-brand-mint-wash/70 via-brand-base to-brand-mint-wash/40 pt-28 md:pt-32 pb-16"
    >
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-border-mint bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest shadow-sm mb-5">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-warm" />
          {cause.category}
        </span>

        <h1 className="font-display font-extrabold uppercase text-5xl sm:text-6xl md:text-7xl leading-[0.94] tracking-tight text-brand-ink-primary overflow-hidden">
          <span data-cause-headline className="block">
            {cause.name}
          </span>
        </h1>

        <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-brand-ink-body leading-relaxed">
          {cause.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Button href={`/donate?cause=${cause.slug}`} variant="primary" size="lg">
            Donate to this cause
          </Button>
          <Button href="/causes" variant="secondary" size="lg">
            All causes
          </Button>
        </div>

        <div ref={mediaStageRef} style={{ perspective: "1400px" }} className="mt-8 w-full max-w-6xl mx-auto">
          <div
            ref={mediaFrameRef}
            style={{ transformStyle: "preserve-3d" }}
            className="w-full aspect-[16/9] max-h-[76vh] rounded-frame overflow-hidden border border-brand-border-mint bg-brand-sage-tint shadow-card-hover relative will-change-transform"
          >
            {cause.imageSrc ? (
              <Image
                src={cause.imageSrc}
                alt={cause.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-mint-wash via-brand-sage-tint to-brand-mint-glow/60 p-8 text-center">
                <span className="rounded-full border border-brand-border-mint bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-forest">
                  {cause.name}
                </span>
                <p className="mt-3 text-sm text-brand-ink-muted max-w-md">
                  {cause.imageAlt} — authentic photo pending download from{" "}
                  {cause.href}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
