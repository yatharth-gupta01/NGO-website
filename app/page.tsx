import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CommitmentStrip } from "@/components/sections/CommitmentStrip";
import { ImpactMarquee } from "@/components/sections/ImpactMarquee";
import { CausesGrid } from "@/components/sections/CausesGrid";
import { StorySection } from "@/components/sections/StorySection";
import { PurposeStats } from "@/components/sections/PurposeStats";
import { JoinBanner } from "@/components/sections/JoinBanner";
import { EventsSection } from "@/components/sections/EventsSection";
import { StoriesCarousel } from "@/components/sections/StoriesCarousel";
import { GallerySection } from "@/components/sections/GallerySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: `${siteContent.brand.name} — ${siteContent.commitmentStrip.heading}`,
  description: `${siteContent.brand.name} (${siteContent.brand.domain}) — grassroots initiatives across India.`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CommitmentStrip />
      <ImpactMarquee />
      <CausesGrid />
      <StorySection />
      <PurposeStats />
      <JoinBanner />
      <EventsSection />
      <StoriesCarousel />
      <GallerySection />
      <ContactSection />
    </>
  );
}
