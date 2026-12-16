import { Hero } from "@/components/sections/Hero";
import { CommitmentStrip } from "@/components/sections/CommitmentStrip";
import { CausesGrid } from "@/components/sections/CausesGrid";
import { StorySection } from "@/components/sections/StorySection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CommitmentStrip />
      <CausesGrid />
      <StorySection />
    </>
  );
}
