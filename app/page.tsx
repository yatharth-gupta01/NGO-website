import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { CommitmentStrip } from "@/components/sections/CommitmentStrip";
import { siteContent } from "@/lib/content";

const CausesGrid = dynamic(() =>
  import("@/components/sections/CausesGrid").then((m) => m.CausesGrid)
);
const StorySection = dynamic(() =>
  import("@/components/sections/StorySection").then((m) => m.StorySection)
);
const PurposeStats = dynamic(() =>
  import("@/components/sections/PurposeStats").then((m) => m.PurposeStats)
);
const JoinBanner = dynamic(() =>
  import("@/components/sections/JoinBanner").then((m) => m.JoinBanner)
);
const EventsSection = dynamic(() =>
  import("@/components/sections/EventsSection").then((m) => m.EventsSection)
);
const StoriesCarousel = dynamic(() =>
  import("@/components/sections/StoriesCarousel").then((m) => m.StoriesCarousel)
);
const GallerySection = dynamic(() =>
  import("@/components/sections/GallerySection").then((m) => m.GallerySection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

export const metadata: Metadata = {
  title: `${siteContent.brand.name} — ${siteContent.commitmentStrip.heading}`,
  description: `${siteContent.brand.name} (${siteContent.brand.domain}) — grassroots initiatives across India.`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CommitmentStrip />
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
