import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGridClient } from "@/components/sections/GalleryGridClient";
import { siteContent } from "@/lib/content";

export default function GalleryPage() {
  const { gallerySection } = siteContent;

  return (
    <section className="pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          label={gallerySection.label}
          heading={gallerySection.heading}
          accent={gallerySection.accent}
        />

        <GalleryGridClient />
      </div>
    </section>
  );
}
