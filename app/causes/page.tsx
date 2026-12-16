import type { Metadata } from "next";
import { CausesGrid } from "@/components/sections/CausesGrid";
import { JoinBanner } from "@/components/sections/JoinBanner";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.causesSection.label,
  description: `${siteContent.causesSection.heading} ${siteContent.causesSection.accent}`,
  openGraph: {
    title: `${siteContent.causesSection.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function CausesPage() {
  return (
    <div className="pt-16 md:pt-20">
      <CausesGrid />
      <JoinBanner />
    </div>
  );
}
