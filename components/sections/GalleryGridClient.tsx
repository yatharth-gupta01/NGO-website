"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { siteContent } from "@/lib/content";

export function GalleryGridClient() {
  const { gallerySection, gallery } = siteContent;
  const tags = useMemo(
    () => [gallerySection.allTag, ...Array.from(new Set(gallery.map((g) => g.tag)))],
    [gallery, gallerySection.allTag]
  );

  const [selectedTag, setSelectedTag] = useState<string>(gallerySection.allTag);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(
    () =>
      selectedTag === gallerySection.allTag
        ? gallery
        : gallery.filter((item) => item.tag === selectedTag),
    [gallery, gallerySection.allTag, selectedTag]
  );

  // Staggered fade on filter changes
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gridRef.current?.querySelectorAll("[data-gallery-card]");
        if (!cards?.length) return;

        gsap.fromTo(
          cards,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.out",
          }
        );
      });
    },
    { scope: gridRef, dependencies: [selectedTag] }
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filteredItems.length]);

  const activeItem =
    lightboxIdx !== null ? filteredItems[lightboxIdx] ?? null : null;

  return (
    <div>
      {/* Filter Pills */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter gallery by tag"
      >
        {tags.map((tag) => {
          const active = tag === selectedTag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setLightboxIdx(null);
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

      {/* Grid */}
      <div
        ref={gridRef}
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredItems.map((item, idx) => (
          <div key={item.id} data-gallery-card>
            <Tilt3D maxTilt={6} className="h-full rounded-card">
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group h-full w-full text-left rounded-card border border-brand-border-subtle bg-brand-base p-3 shadow-card transition-all duration-fast hover:border-brand-border-mint hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-btn bg-brand-sage-tint">
                  {item.imageSrc ? (
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-base group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-6 text-center text-xs text-brand-ink-muted">
                      {item.imageAlt}
                    </div>
                  )}
                </div>

                <div className="mt-3 px-1 flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-brand-ink-primary truncate">
                    {item.caption}
                  </span>
                  <span className="shrink-0 rounded-full bg-brand-mint-wash px-2.5 py-0.5 text-[11px] font-semibold text-brand-forest">
                    {item.tag}
                  </span>
                </div>
              </button>
            </Tilt3D>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink-dark/85 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-frame bg-brand-base p-4 sm:p-6 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIdx(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-ink-primary shadow-sm hover:bg-brand-mint-wash"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card bg-brand-sage-tint">
              {activeItem.imageSrc ? (
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center text-sm text-brand-ink-muted">
                  {activeItem.imageAlt}
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <span className="rounded-full bg-brand-mint-wash px-2.5 py-0.5 text-xs font-semibold text-brand-forest">
                  {activeItem.tag}
                </span>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-brand-ink-primary">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-border-subtle hover:bg-brand-mint-wash"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? null : (prev + 1) % filteredItems.length
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-border-subtle hover:bg-brand-mint-wash"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
