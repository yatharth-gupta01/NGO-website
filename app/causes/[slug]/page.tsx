import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CauseHero } from "@/components/sections/CauseHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/lib/content";

export function generateStaticParams() {
  return siteContent.causes.map((cause) => ({
    slug: cause.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cause = siteContent.causes.find((c) => c.slug === slug);
  if (!cause) return {};
  return {
    title: cause.name,
    description: cause.description,
    openGraph: {
      title: `${cause.name} | ${siteContent.brand.name}`,
      description: cause.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

export default async function CauseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cause = siteContent.causes.find((c) => c.slug === slug);

  if (!cause) {
    notFound();
  }

  const relatedGallery = siteContent.gallery.filter(
    (item) => item.tag.toLowerCase() === cause.name.toLowerCase()
  );

  const otherCauses = siteContent.causes.filter((c) => c.slug !== cause.slug);

  return (
    <>
      <CauseHero cause={cause} />

      {/* Overlapping Description Curtain */}
      <section className="relative z-20 -mt-6 md:-mt-12 rounded-t-frame bg-brand-base border-t border-brand-border-subtle shadow-[0_-12px_36px_rgba(11,59,36,0.08)] py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            label={cause.category}
            heading="About"
            accent={cause.name}
          />

          <Reveal className="space-y-4">
            {cause.fullDescription.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-lg leading-relaxed text-brand-ink-body"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="pt-4">
            <Button href={`/donate?cause=${cause.slug}`} variant="primary" size="lg">
              Donate to this cause
            </Button>
          </div>
        </div>
      </section>

      {/* Related Gallery Photos */}
      {relatedGallery.length > 0 && (
        <section className="py-16 md:py-20 bg-brand-mint-wash/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              label={siteContent.gallerySection.label}
              heading={cause.name}
              accent="in Action"
            />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedGallery.map((item) => (
                <figure
                  key={item.id}
                  className="rounded-card border border-brand-border-subtle bg-brand-base p-3 shadow-card"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-btn bg-brand-sage-tint">
                    {item.imageSrc ? (
                      <Image
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center text-xs text-brand-ink-muted">
                        {item.imageAlt}
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-3 px-1 text-sm font-medium text-brand-ink-primary">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Causes */}
      <section className="py-16 md:py-24 bg-brand-base border-t border-brand-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Explore More"
            heading="Other"
            accent="Causes"
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherCauses.map((other) => (
              <Link
                key={other.slug}
                href={other.href}
                className="group flex flex-col justify-between rounded-card border border-brand-border-subtle bg-brand-sage-tint/60 p-5 transition-all duration-fast hover:-translate-y-1 hover:border-brand-border-mint hover:bg-brand-base hover:shadow-card"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-warm">
                    {other.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-brand-ink-primary">
                    {other.name}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-forest">
                  Explore
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
