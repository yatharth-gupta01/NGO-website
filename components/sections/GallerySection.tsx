"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function GallerySection() {
  const { gallerySection, gallery } = siteContent;
  const tags = useMemo(
    () => [gallerySection.allTag, ...Array.from(new Set(gallery.map((g) => g.tag)))],
    [gallery, gallerySection.allTag]
  );

  const [selectedTag, setSelectedTag] = useState<string>(gallerySection.allTag);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const dragTrackRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const dragState = useRef<{
    active: boolean;
    startPointerX: number;
    startTrackX: number;
    currentX: number;
    lastX: number;
    lastTime: number;
    velocity: number;
  }>({
    active: false,
    startPointerX: 0,
    startTrackX: 0,
    currentX: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });

  const filteredItems = useMemo(
    () =>
      selectedTag === gallerySection.allTag
        ? gallery
        : gallery.filter((item) => item.tag === selectedTag),
    [gallery, gallerySection.allTag, selectedTag]
  );

  // Pinned horizontal scroll on scroll-down (owns scrollTrackRef EXCLUSIVELY); permanently stopped after reaching footer
  useGSAP(
    () => {
      if (completedRef.current) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrollTrack = scrollTrackRef.current;
        const dragTrack = dragTrackRef.current;
        const section = sectionRef.current;
        if (!scrollTrack || !dragTrack || !section) return;

        const getDistance = () =>
          Math.max(0, dragTrack.scrollWidth - scrollTrack.parentElement!.clientWidth);

        if (getDistance() <= 0) return;

        const tween = gsap.to(scrollTrack, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance() + 180}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.4,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        const footer = document.querySelector("footer");
        if (!footer) return;

        const footerTrigger = ScrollTrigger.create({
          trigger: footer,
          start: "top 95%",
          once: true,
          onEnter: () => {
            if (completedRef.current) return;
            completedRef.current = true;

            const scrollBefore = window.scrollY;
            const heightBefore = document.documentElement.scrollHeight;

            tween.scrollTrigger?.kill(true);
            tween.kill();
            gsap.set(scrollTrack, { x: 0 });
            gsap.set(dragTrack, { x: 0 });
            dragState.current.currentX = 0;

            ScrollTrigger.refresh();

            const heightAfter = document.documentElement.scrollHeight;
            const removedHeight = heightBefore - heightAfter;
            if (removedHeight > 0) {
              window.scrollTo({
                top: Math.max(0, scrollBefore - removedHeight),
                behavior: "instant" as ScrollBehavior,
              });
            }
          },
        });

        return () => {
          footerTrigger.kill();
        };
      });
    },
    { scope: sectionRef, dependencies: [selectedTag] }
  );

  // Drag/swipe handlers ONLY touch dragTrackRef — NEVER kill ScrollTrigger's tween!
  const getDragBounds = () => {
    const scrollTrack = scrollTrackRef.current;
    const dragTrack = dragTrackRef.current;
    if (!scrollTrack || !dragTrack) return { min: 0, max: 0 };
    const totalDistance = Math.max(
      0,
      dragTrack.scrollWidth - (scrollTrack.parentElement?.clientWidth ?? 0)
    );
    const scrollX = Number(gsap.getProperty(scrollTrack, "x")) || 0;
    // Keep combined (scrollX + dragX) strictly inside [-totalDistance, 0]
    return {
      min: Math.min(0, -totalDistance - scrollX),
      max: Math.max(0, -scrollX),
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const dragTrack = dragTrackRef.current;
    if (!dragTrack) return;
    gsap.killTweensOf(dragTrack);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const current = Number(gsap.getProperty(dragTrack, "x"));
    const safeCurrent = Number.isNaN(current) ? dragState.current.currentX : current;
    dragState.current = {
      active: true,
      startPointerX: e.clientX,
      startTrackX: safeCurrent,
      currentX: safeCurrent,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const dragTrack = dragTrackRef.current;
    if (!dragState.current.active || !dragTrack) return;
    const now = performance.now();
    const dt = Math.max(8, now - dragState.current.lastTime);
    const dx = e.clientX - dragState.current.lastX;
    dragState.current.velocity = dx / dt;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;

    // 1.7x responsive swipe sensitivity on touch
    const multiplier = e.pointerType === "touch" ? 1.7 : 1.25;
    const raw =
      dragState.current.startTrackX +
      (e.clientX - dragState.current.startPointerX) * multiplier;
    const { min, max } = getDragBounds();
    const clamped = Math.max(min, Math.min(max, raw));
    dragState.current.currentX = clamped;
    gsap.set(dragTrack, { x: clamped });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const dragTrack = dragTrackRef.current;
    if (!dragState.current.active || !dragTrack) return;
    dragState.current.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    const { min, max } = getDragBounds();
    const momentum = dragState.current.velocity * 260;
    const target = Math.max(
      min,
      Math.min(max, dragState.current.currentX + momentum)
    );
    dragState.current.currentX = target;
    gsap.to(dragTrack, {
      x: target,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label={gallerySection.label}
      className="relative z-20 py-16 md:py-24 bg-brand-mint-wash overflow-hidden"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            label={gallerySection.label}
            heading={gallerySection.heading}
            accent={gallerySection.accent}
          />

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by cause">
            {tags.map((tag) => {
              const active = tag === selectedTag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    dragState.current.currentX = 0;
                    if (scrollTrackRef.current) gsap.set(scrollTrackRef.current, { x: 0 });
                    if (dragTrackRef.current) {
                      gsap.killTweensOf(dragTrackRef.current);
                      gsap.set(dragTrackRef.current, { x: 0 });
                    }
                    setSelectedTag(tag);
                  }}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-brand-ink-primary text-white"
                      : "border border-brand-border-subtle bg-white text-brand-ink-body hover:border-brand-border-mint"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Nested tracks: scrollTrackRef (ScrollTrigger) wraps dragTrackRef (touch/mouse drag) */}
        <div
          style={{ touchAction: "pan-y" }}
          className="mt-10 overflow-hidden cursor-grab active:cursor-grabbing select-none"
        >
          <div ref={scrollTrackRef} className="will-change-transform">
            <div
              ref={dragTrackRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{ touchAction: "pan-y" }}
              className="flex gap-6 will-change-transform"
            >
              {filteredItems.map((item) => (
                <figure
                  key={item.id}
                  className="snap-start shrink-0 w-[82vw] sm:w-[360px] md:w-[400px] rounded-card border border-brand-border-subtle bg-brand-base p-3 shadow-card"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-btn bg-brand-sage-tint">
                    {item.imageSrc ? (
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 82vw, 400px"
                        className="object-cover pointer-events-none"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center text-xs text-brand-ink-muted">
                        {item.imageAlt}
                      </div>
                    )}
                  </div>

                  <figcaption className="mt-3 px-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-brand-ink-primary truncate">
                      {item.caption}
                    </span>
                    <span className="shrink-0 rounded-full bg-brand-mint-wash px-2.5 py-0.5 text-[11px] font-semibold text-brand-forest">
                      {item.tag}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
