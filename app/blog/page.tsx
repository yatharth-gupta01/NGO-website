import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.storiesCarousel.label,
  description: `${siteContent.storiesCarousel.heading} ${siteContent.storiesCarousel.accent}`,
  openGraph: {
    title: `${siteContent.storiesCarousel.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function BlogPage() {
  const { storiesCarousel, blogPosts } = siteContent;

  return (
    <section className="pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={storiesCarousel.label}
          heading={storiesCarousel.heading}
          accent={storiesCarousel.accent}
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col justify-between rounded-card border border-brand-border-subtle bg-brand-base p-5 shadow-card transition-all duration-fast ease-out-expo hover:-translate-y-1.5 hover:border-brand-border-mint hover:shadow-card-hover"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-btn bg-brand-sage-tint">
                    {post.imageSrc ? (
                      <Image
                        src={post.imageSrc}
                        alt={post.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-brand-ink-muted">
                        {post.imageAlt}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.1em]">
                    <span className="rounded-full bg-brand-mint-wash px-3 py-0.5 text-brand-forest">
                      {post.category}
                    </span>
                    <span className="text-brand-ink-muted">{post.publishedAt}</span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brand-ink-primary">
                    {post.title}
                  </h2>

                  <p className="mt-2 text-sm text-brand-ink-body line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-brand-border-subtle flex items-center justify-between text-sm font-semibold text-brand-forest">
                  <span>{storiesCarousel.readMoreLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-fast ease-out-expo group-hover:translate-x-1.5"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
