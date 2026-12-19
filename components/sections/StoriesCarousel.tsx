"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteContent } from "@/lib/content";

export function StoriesCarousel() {
  const { storiesCarousel, blogPosts } = siteContent;
  const [activeIndex, setActiveIndex] = useState(0);
  const total = blogPosts.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const progress = total > 0 ? (activeIndex + 1) / total : 1;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section
      aria-roledescription="carousel"
      aria-label={storiesCarousel.label}
      className="relative py-20 md:py-28 bg-transparent overflow-hidden"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeading
            label={storiesCarousel.label}
            heading={storiesCarousel.heading}
            accent={storiesCarousel.accent}
          />

          <div className="flex items-center gap-3">
            <span
              aria-live="polite"
              className="font-display text-xl font-bold tabular-nums text-brand-ink-primary"
            >
              {formattedIndex}/{formattedTotal}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous story"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border-subtle bg-brand-base text-brand-ink-primary transition-colors hover:border-brand-border-mint hover:bg-brand-mint-wash"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next story"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border-subtle bg-brand-base text-brand-ink-primary transition-colors hover:border-brand-border-mint hover:bg-brand-mint-wash"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D Perspective Slide Track */}
        <div style={{ perspective: "1200px" }} className="mt-10 overflow-hidden">
          <div
            className="flex transition-transform duration-slow ease-out-expo will-change-transform"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {blogPosts.map((post, idx) => {
              const isActive = idx === activeIndex;
              const rotateY = idx < activeIndex ? 10 : idx > activeIndex ? -10 : 0;
              return (
              <article
                key={post.slug}
                style={{
                  transform: `rotateY(${rotateY}deg) scale(${isActive ? 1 : 0.94})`,
                }}
                className="w-full shrink-0 pr-0 transition-transform duration-slow ease-out-expo will-change-transform"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-frame border border-brand-border-subtle bg-brand-sage-tint/50 p-6 sm:p-8 shadow-card transition-colors hover:border-brand-border-mint"
                >
                  <div className="lg:col-span-5 relative aspect-[16/10] overflow-hidden rounded-card bg-brand-mint-wash border border-brand-border-mint/70">
                    {post.imageSrc ? (
                      <Image
                        src={post.imageSrc}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center text-xs text-brand-ink-muted">
                        {post.imageAlt}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em]">
                      <span className="rounded-full bg-brand-mint-glow px-3 py-0.5 text-brand-ink-primary">
                        {post.category}
                      </span>
                      <span className="text-brand-ink-muted">{post.publishedAt}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-brand-ink-primary">
                      {post.title}
                    </h3>

                    <p className="text-sm sm:text-base text-brand-ink-body leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest pt-1">
                      <span>{storiesCarousel.readMoreLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-fast ease-out-expo group-hover:translate-x-1.5"
                      />
                    </span>
                  </div>
                </Link>
              </article>
              );
            })}
          </div>
        </div>

        {/* GPU-only Progress Bar (scaleX) */}
        <div
          aria-hidden="true"
          className="mt-6 h-1 w-full overflow-hidden rounded-full bg-brand-border-subtle"
        >
          <div
            className="h-full w-full origin-left rounded-full bg-brand-emerald transition-transform duration-base ease-out-expo will-change-transform"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </section>
  );
}
