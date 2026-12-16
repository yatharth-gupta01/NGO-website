import { Hero } from "@/components/sections/Hero";
import { CommitmentStrip } from "@/components/sections/CommitmentStrip";
import { CausesGrid } from "@/components/sections/CausesGrid";
import { StorySection } from "@/components/sections/StorySection";
import { PurposeStats } from "@/components/sections/PurposeStats";
import { JoinBanner } from "@/components/sections/JoinBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CommitmentStrip />
      <CausesGrid />
      <StorySection />
      <PurposeStats />
      <JoinBanner />
    </>
  );
}
