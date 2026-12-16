import { SectionHeading } from "@/components/ui/SectionHeading";
import { MilestonesTimeline } from "@/components/sections/MilestonesTimeline";
import { JoinBanner } from "@/components/sections/JoinBanner";
import { siteContent } from "@/lib/content";

export default function MilestonesPage() {
  const { milestonesPage } = siteContent;

  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label={milestonesPage.label}
            heading={milestonesPage.heading}
            accent={milestonesPage.accent}
            align="center"
          />
          <p className="mt-4 text-center text-base text-brand-ink-body max-w-2xl mx-auto">
            {milestonesPage.subtext}
          </p>

          <div className="mt-12">
            <MilestonesTimeline />
          </div>
        </div>
      </section>

      <JoinBanner />
    </>
  );
}
