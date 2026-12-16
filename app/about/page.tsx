import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CommitmentStrip } from "@/components/sections/CommitmentStrip";
import { CausesGrid } from "@/components/sections/CausesGrid";
import { JoinBanner } from "@/components/sections/JoinBanner";
import { siteContent } from "@/lib/content";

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
