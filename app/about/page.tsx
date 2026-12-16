import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CommitmentStrip } from "@/components/sections/CommitmentStrip";
import { CausesGrid } from "@/components/sections/CausesGrid";
import { JoinBanner } from "@/components/sections/JoinBanner";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.aboutPage.label,
  description: `${siteContent.aboutPage.label} — ${siteContent.brand.name}`,
  openGraph: {
    title: `${siteContent.aboutPage.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  const { aboutPage } = siteContent;

  return (
    <>
      <section className="pt-32 pb-16 md:pb-20 bg-gradient-to-b from-brand-mint-wash/60 to-brand-base">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            label={aboutPage.label}
            heading={aboutPage.heading}
            accent={aboutPage.accent}
          />
          <Reveal className="space-y-4">
            {aboutPage.paragraphs.map((p, idx) => (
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

      <CommitmentStrip />
      <CausesGrid />
      <JoinBanner />
    </>
  );
}
