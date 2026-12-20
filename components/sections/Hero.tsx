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
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/lib/content";

const AUTOPLAY_MS = 5500;

const floatingIcons = [
  { Icon: BookOpen, label: "Education", pos: "top-6 left-4 md:left-10" },
  { Icon: HeartHandshake, label: "Community", pos: "top-16 right-4 md:right-12" },
  { Icon: PawPrint, label: "Animal Care", pos: "bottom-24 left-6 md:left-16" },
  { Icon: Leaf, label: "Environment", pos: "bottom-20 right-6 md:right-14" },
];

const floatingStats = [
  { value: "50K+", label: "Meals & Clothes" },
  { value: "30K+", label: "Interns Trained" },
  { value: "20K+", label: "Saplings Planted" },
  { value: "900+", label: "Women Empowered" },
];

export function Hero() {
  const slides = siteContent.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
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

  // GSAP load + ripple + floating chip animations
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

        // 2. Gentle drift on floating chips & stat cards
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

      // Desktop pointer parallax on floating chips & stat cards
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
      className="relative z-10 min-h-[92vh] md:min-h-screen flex flex-col items-center justify-between overflow-hidden bg-[#ECFDF5] pt-24 pb-8"
    >
      {/* Full-bleed auto-changing slide images behind the text (low opacity) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {slides.map((slide, idx) =>
          slide.imageSrc ? (
            <div
              key={`bg-${slide.id}`}
              className={`absolute inset-0 transition-opacity duration-slow ease-out-expo ${
                idx === activeIndex ? "opacity-[0.58]" : "opacity-0"
              }`}
            >
              <Image
                src={slide.imageSrc}
                alt=""
                fill
                quality={90}
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-top"
              />
            </div>
          ) : null
        )}
        {/* Light readability veil keeping photos vivid and text crisp */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.42)_0%,rgba(236,253,245,0.22)_58%,rgba(236,253,245,0.45)_100%)]" />
      </div>

      {/* Concentric Ripple Circles Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center"
      >
        <div
          data-hero-ripple
          className="absolute h-[280px] w-[280px] sm:h-[420px] sm:w-[420px] rounded-full border border-brand-border-mint/80 bg-white/15"
        />
        <div
          data-hero-ripple
          className="absolute h-[420px] w-[420px] sm:h-[620px] sm:w-[620px] rounded-full border border-brand-border-mint/60"
        />
        <div
          data-hero-ripple
          className="absolute h-[560px] w-[560px] sm:h-[820px] sm:w-[820px] rounded-full border border-brand-mint-glow/70"
        />
      </div>

      {/* Floating Icon Chips (sm+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
      >
        {floatingIcons.map(({ Icon, label, pos }) => (
          <div
            key={label}
            data-float-chip
            className={`hidden sm:flex absolute ${pos} h-11 w-11 items-center justify-center rounded-card border border-brand-border-mint bg-white/90 text-brand-forest shadow-card backdrop-blur-sm`}
          >
            <Icon className="h-5 w-5" />
          </div>
        ))}
      </div>

      {/* Soft content layout filling the entire hero screen cleanly */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
        {/* Slide Content Stack (cross-fade via opacity) */}
        <div className="relative w-full max-w-5xl min-h-[280px] sm:min-h-[320px] flex items-center justify-center overflow-hidden rounded-frame bg-white/45 backdrop-blur-[4px] border border-white/60 shadow-[0_24px_60px_-20px_rgba(11,59,36,0.16)] px-6 py-10 sm:px-12 sm:py-12">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                data-slide-index={idx}
                aria-hidden={!isActive}
                className={`w-full transition-opacity duration-base ease-out-expo ${
                  isActive
                    ? "relative opacity-100 z-10"
                    : "pointer-events-none absolute inset-0 opacity-0 z-0 flex flex-col items-center justify-center px-6 sm:px-12"
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-border-mint bg-white/95 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest shadow-sm mb-4 sm:mb-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-warm" />
                  {slide.label}
                </span>

                <h1 className="font-display font-extrabold uppercase text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.94] tracking-tight text-brand-ink-primary break-words">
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

                <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg font-medium text-brand-ink-primary/90 leading-relaxed">
                  {slide.subtext}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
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

        {/* Slide Tabs + Controls */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-fast ${
                  idx === activeIndex
                    ? "bg-[#0B3B24] text-white shadow-sm"
                    : "border border-white/80 bg-white/85 text-brand-ink-primary hover:bg-white"
                }`}
              >
                {slide.label.replace(/^Project\s+/i, "")}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 rounded-full border border-brand-border-subtle bg-white/95 px-3 py-1.5 shadow-card backdrop-blur-sm">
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
        </div>
        </div>

        {/* Full-width bottom Impact Stats Bar anchoring the landing screen */}
        <div className="w-full max-w-6xl mx-auto pt-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 rounded-card border border-white/80 bg-white/88 backdrop-blur-sm p-4 sm:p-5 shadow-[0_18px_40px_-14px_rgba(11,59,36,0.22)]">
            {floatingStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center text-center px-2 py-1"
              >
                <span className="font-display text-3xl sm:text-4xl font-extrabold leading-none text-brand-warm">
                  {stat.value}
                </span>
                <span className="mt-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-brand-ink-primary">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
