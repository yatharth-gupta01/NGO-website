"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Leaf,
  Pause,
  PawPrint,
  Play,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const AUTOPLAY_MS = 5500;

const floatingIcons = [
  { Icon: BookOpen, label: "Education", pos: "top-6 left-4 md:left-10" },
  { Icon: HeartHandshake, label: "Community", pos: "top-16 right-4 md:right-12" },
  { Icon: PawPrint, label: "Animal Care", pos: "bottom-24 left-6 md:left-16" },
  { Icon: Leaf, label: "Environment", pos: "bottom-20 right-6 md:right-14" },
];

export function Hero() {
  const slides = siteContent.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Autoplay (pauses on explicit pause, hover, focus, or reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || isPaused || isHovering || isFocused) return;

    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, isHovering, isFocused]);

  // GSAP load + scroll + ripple + floating chip animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Slow concentric ripple circles behind headline
        const ripples = sectionRef.current?.querySelectorAll("[data-hero-ripple]");
        ripples?.forEach((ring, i) => {
          gsap.fromTo(
            ring,
            { scale: 0.92, opacity: 0.45 },
            {
              scale: 1.12,
              opacity: 0.12,
              duration: 4.5 + i * 0.9,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: i * 0.6,
            }
          );
        });

        // 2. Gentle drift on floating icon chips
        const chips = sectionRef.current?.querySelectorAll("[data-float-chip]");
        chips?.forEach((chip, i) => {
          gsap.to(chip, {
            y: i % 2 === 0 ? -10 : 10,
            duration: 3 + i * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
      });

      // Mobile (< 768px): unpinned lightweight scroll-linked 3D flatten & scale so animations are clearly visible
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        if (!mediaFrameRef.current) return;

        gsap.fromTo(
          mediaFrameRef.current,
          { rotateX: 10, scale: 0.94, y: 16 },
          {
            rotateX: 0,
            scale: 1.03,
            y: -8,
            ease: "none",
            transformOrigin: "center top",
            scrollTrigger: {
              trigger: mediaFrameRef.current,
              start: "top 95%",
              end: "bottom 25%",
              scrub: 0.4,
            },
          }
        );
      });

      // Desktop-only (>= 768px): pin hero, 3D rotateX flatten & scale photo frame to fill screen
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!sectionRef.current || !mediaFrameRef.current) return;

        gsap.fromTo(
          mediaFrameRef.current,
          { rotateX: 12, scale: 0.98, yPercent: 0 },
          {
            rotateX: 0,
            scale: 1.18,
            yPercent: -6,
            ease: "none",
            transformOrigin: "center top",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=85%",
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
            },
          }
        );
      });

      // Desktop pointer parallax on floating icon chips
      mm.add(
        "(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
        () => {
          const section = sectionRef.current;
          const chips = section?.querySelectorAll<HTMLElement>("[data-float-chip]");
          if (!section || !chips?.length) return;

          const setters = Array.from(chips).map((chip, idx) => ({
            x: gsap.quickTo(chip, "x", { duration: 0.6, ease: "power2.out" }),
            y: gsap.quickTo(chip, "y", { duration: 0.6, ease: "power2.out" }),
            factor: (idx % 2 === 0 ? 1 : -1) * (10 + idx * 3),
          }));

          const onMove = (e: MouseEvent) => {
            const rect = section.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            setters.forEach((s) => {
              s.x(nx * s.factor);
              s.y(ny * s.factor);
            });
          };

          section.addEventListener("mousemove", onMove, { passive: true });
          return () => section.removeEventListener("mousemove", onMove);
        }
      );
    },
    { scope: sectionRef }
  );

  // Headline line-by-line reveal on load & slide change
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = sectionRef.current?.querySelectorAll(
          `[data-slide-index="${activeIndex}"] [data-headline-line]`
        );
        if (!lines?.length) return;

        gsap.fromTo(
          lines,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [activeIndex] }
  );

  const currentSlide = slides[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="InAmigos Foundation initiatives"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (Math.abs(delta) > 48) {
          if (delta < 0) goNext();
          else goPrev();
        }
        touchStartX.current = null;
      }}
      className="relative z-10 min-h-[92vh] md:min-h-screen overflow-hidden bg-gradient-to-b from-brand-mint-wash/70 via-brand-base to-brand-mint-wash/40 pt-28 md:pt-32 pb-16"
    >
      {/* Concentric Ripple Circles Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 flex items-center justify-center"
      >
        <div
          data-hero-ripple
          className="absolute h-[280px] w-[280px] sm:h-[420px] sm:w-[420px] rounded-full border border-brand-border-mint/70 bg-brand-mint-wash/30"
        />
        <div
          data-hero-ripple
          className="absolute h-[420px] w-[420px] sm:h-[620px] sm:w-[620px] rounded-full border border-brand-border-mint/50"
        />
        <div
          data-hero-ripple
          className="absolute h-[560px] w-[560px] sm:h-[820px] sm:w-[820px] rounded-full border border-brand-mint-glow/60"
        />
      </div>

      {/* Floating Icon Chips (visible on mobile with gentle drift; mouse-reactive on desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none w-full relative"
      >
        {floatingIcons.map(({ Icon, label, pos }) => (
          <div
            key={label}
            data-float-chip
            className={`flex absolute ${pos} z-20 h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-card border border-brand-border-mint bg-white/90 text-brand-forest shadow-card backdrop-blur-sm`}
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 flex flex-col items-center text-center">
        {/* Slide Content Stack (cross-fade via opacity) */}
        <div className="relative w-full max-w-4xl min-h-[260px] sm:min-h-[280px] flex items-center justify-center">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                data-slide-index={idx}
                aria-hidden={!isActive}
                className={`transition-opacity duration-base ease-out-expo ${
                  isActive
                    ? "relative opacity-100 z-10"
                    : "pointer-events-none absolute inset-0 opacity-0 z-0 flex flex-col items-center justify-center"
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-border-mint bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest shadow-sm mb-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-warm" />
                  {slide.label}
                </span>

                <h1 className="font-display font-extrabold uppercase text-5xl sm:text-6xl md:text-7xl leading-[0.94] tracking-tight text-brand-ink-primary">
                  {slide.headlineLines.map((line, lineIdx) => (
                    <span key={lineIdx} className="block overflow-hidden">
                      <span
                        data-headline-line
                        className={`block ${
                          lineIdx === slide.headlineLines.length - 1
                            ? "text-brand-forest"
                            : ""
                        }`}
                      >
                        {line}
                      </span>
                    </span>
                  ))}
                </h1>

                <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-brand-ink-body leading-relaxed">
                  {slide.subtext}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                  <Button
                    href={slide.exploreHref}
                    variant="secondary"
                    tabIndex={isActive ? 0 : -1}
                  >
                    {slide.exploreLabel}
                  </Button>
                  <Button
                    href={slide.donateHref}
                    variant="primary"
                    tabIndex={isActive ? 0 : -1}
                  >
                    {slide.donateLabel}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide Controls: 1/5 counter, Prev/Next, Pause */}
        <div className="mt-8 flex items-center gap-3 rounded-full border border-brand-border-subtle bg-white/90 px-3 py-1.5 shadow-card backdrop-blur-sm">
          <button
            type="button"
            onClick={goPrev}
            aria-label={siteContent.hero.controls.previousLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-brand-ink-primary hover:bg-brand-mint-wash transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span
            aria-live="polite"
            className="min-w-[2.5rem] text-xs font-semibold tabular-nums text-brand-ink-primary"
          >
            {activeIndex + 1}/{slides.length}
          </span>

          <button
            type="button"
            onClick={goNext}
            aria-label={siteContent.hero.controls.nextLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-brand-ink-primary hover:bg-brand-mint-wash transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span aria-hidden="true" className="h-4 w-px bg-brand-border-subtle" />

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={
              isPaused
                ? siteContent.hero.controls.playLabel
                : siteContent.hero.controls.pauseLabel
            }
            aria-pressed={isPaused}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-brand-ink-primary hover:bg-brand-mint-wash transition-colors"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Expanding 3D Hero Photo Frame (rotates flat & scales up on scroll on desktop >= 768px) */}
        <div
          style={{ perspective: "1400px" }}
          className="mt-10 w-full max-w-[1440px]"
        >
          <div
            ref={mediaFrameRef}
            style={{ transformStyle: "preserve-3d" }}
            className="w-full aspect-[16/9] rounded-frame overflow-hidden border border-brand-border-mint bg-brand-sage-tint shadow-card-hover relative will-change-transform"
          >
            {slides.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-slow ease-out-expo ${
                  idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                {slide.imageSrc ? (
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    fill
                    quality={90}
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 1440px"
                    className="object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-mint-wash via-brand-sage-tint to-brand-mint-glow/60 p-8 text-center">
                    <span className="rounded-full border border-brand-border-mint bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-forest">
                      {slide.label}
                    </span>
                    <p className="mt-3 text-sm text-brand-ink-muted max-w-md">
                      {slide.imageAlt} — authentic photo pending download from{" "}
                      {currentSlide.exploreHref}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
