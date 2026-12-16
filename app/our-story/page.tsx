import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StorySection } from "@/components/sections/StorySection";
import { PurposeStats } from "@/components/sections/PurposeStats";
import { JoinBanner } from "@/components/sections/JoinBanner";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.ourStoryPage.label,
  description: `${siteContent.ourStoryPage.heading} ${siteContent.ourStoryPage.accent}`,
  openGraph: {
    title: `${siteContent.ourStoryPage.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function OurStoryPage() {
  const { ourStoryPage } = siteContent;

  return (
    <>
      <section className="pt-32 pb-12 md:pb-16 bg-gradient-to-b from-brand-mint-wash/60 to-brand-base">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            label={ourStoryPage.label}
            heading={ourStoryPage.heading}
            accent={ourStoryPage.accent}
          />

          <Reveal className="flex flex-wrap gap-3">
            <span className="rounded-full border border-brand-border-mint bg-white px-4 py-1 text-xs font-semibold text-brand-forest">
              Founded: {ourStoryPage.foundingYear}
            </span>
            <span className="rounded-full border border-brand-border-mint bg-white px-4 py-1 text-xs font-semibold text-brand-forest">
              Origin: {ourStoryPage.foundingPlace}
            </span>
          </Reveal>

          <Reveal delay={0.08} className="space-y-4">
            {ourStoryPage.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base sm:text-lg leading-relaxed text-brand-ink-body"
              >
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <StorySection />
      <PurposeStats />
      <JoinBanner />
    </>
  );
}
