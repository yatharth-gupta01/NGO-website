import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/lib/content";

export function generateStaticParams() {
  return siteContent.blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = siteContent.blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${siteContent.brand.name}`,
      description: post.excerpt,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = siteContent.blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em]">
          <span className="rounded-full bg-brand-mint-glow px-3 py-1 text-brand-ink-primary">
            {post.category}
          </span>
          <span className="text-brand-ink-muted">{post.publishedAt}</span>
        </div>

        <SectionHeading heading={post.title} />

        <div className="relative aspect-[16/9] overflow-hidden rounded-frame border border-brand-border-mint bg-brand-sage-tint shadow-card">
          {post.imageSrc ? (
            <Image
              src={post.imageSrc}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-brand-ink-muted">
              {post.imageAlt}
            </div>
          )}
        </div>

        <Reveal className="space-y-4 pt-2">
          {post.body.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg leading-relaxed text-brand-ink-body"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <div className="pt-6 border-t border-brand-border-subtle flex flex-wrap gap-3.5">
          <Button href="/blog" variant="secondary">
            Back to all stories
          </Button>
          <Button href="/donate" variant="primary">
            Support our work
          </Button>
        </div>
      </div>
    </article>
  );
}
