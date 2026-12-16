import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.internshipsPage.label,
  description: `${siteContent.internshipsPage.heading} ${siteContent.internshipsPage.accent}`,
  openGraph: {
    title: `${siteContent.internshipsPage.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function InternshipsPage() {
  const { internshipsPage } = siteContent;

  return (
    <section className="pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={internshipsPage.label}
          heading={internshipsPage.heading}
          accent={internshipsPage.accent}
          align="center"
        />
        <p className="mt-4 text-center text-base text-brand-ink-body">
          {internshipsPage.subtext}
        </p>

        <div className="mt-10">
          <InquiryForm
            mode="internships"
            submitLabel={internshipsPage.submitLabel}
            successTitle={internshipsPage.successTitle}
            successMessage={internshipsPage.successMessage}
          />
        </div>
      </div>
    </section>
  );
}
