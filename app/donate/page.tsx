import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DonateForm } from "@/components/sections/DonateForm";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.nav.donateCta.label,
  description: siteContent.donatePage.subtext,
  openGraph: {
    title: `${siteContent.nav.donateCta.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function DonatePage() {
  const { donatePage } = siteContent;

  return (
    <section className="relative pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={donatePage.label}
          heading={donatePage.heading}
          accent={donatePage.accent}
          align="center"
        />
        <p className="mt-4 text-center text-base text-brand-ink-body">
          {donatePage.subtext}
        </p>

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="rounded-frame border border-brand-border-subtle bg-brand-sage-tint/50 p-10 text-center text-sm text-brand-ink-muted">
                Loading donation form...
              </div>
            }
          >
            <DonateForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
