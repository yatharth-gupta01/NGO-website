"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { siteContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const { storySection } = siteContent;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Line-by-line text reveal
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = sectionRef.current?.querySelectorAll("[data-story-line]");
        if (lines?.length) {
          gsap.from(lines, {
            yPercent: 100,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          });
        }
      });

      // Mobile (< 768px): lighter scroll parallax so depth motion is visible on phones
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        if (!imageRef.current || !sectionRef.current) return;

        gsap.fromTo(
          imageRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 95%",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      });

      // Desktop-only slight image parallax (>= 768px)
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!imageRef.current || !sectionRef.current) return;

        gsap.fromTo(
          imageRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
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
      aria-label={storySection.label}
      className="relative py-20 md:py-28 bg-brand-base overflow-hidden"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* 3D Parallax Image Frame */}
          <div className="lg:col-span-6">
            <Tilt3D maxTilt={6} perspective={1200} className="rounded-frame">
              <div className="relative aspect-[4/3] overflow-hidden rounded-frame border border-brand-border-mint bg-brand-sage-tint shadow-card-hover">
                <div ref={imageRef} className="absolute -inset-y-6 inset-x-0 will-change-transform">
                  {storySection.imageSrc ? (
                    <Image
                      src={storySection.imageSrc}
                      alt={storySection.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-mint-wash via-brand-sage-tint to-brand-mint-glow/50 p-8 text-center">
                      <span className="rounded-full border border-brand-border-mint bg-white/85 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-forest">
                        {storySection.label}
                      </span>
                      <p className="mt-3 max-w-sm text-sm text-brand-ink-muted">
                        {storySection.imageAlt} — authentic photo pending download from{" "}
                        {storySection.ctaHref}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Tilt3D>
          </div>

          {/* Line-by-line Story Copy + Link */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              label={storySection.label}
              heading={storySection.heading}
              accent={storySection.accent}
            />

            <div className="space-y-4">
              {storySection.lines.map((line, idx) => (
                <div key={idx} className="overflow-hidden">
                  <p
                    data-story-line
                    className="text-base sm:text-lg leading-relaxed text-brand-ink-body"
                  >
                    {line}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button href={storySection.ctaHref} variant="secondary">
                {storySection.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
