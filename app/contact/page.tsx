import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.contactPage.label,
  description: `${siteContent.contactPage.heading} ${siteContent.contactPage.accent}`,
  openGraph: {
    title: `${siteContent.contactPage.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  const { contactPage, contact } = siteContent;

  return (
    <section className="pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              label={contactPage.label}
              heading={contactPage.heading}
              accent={contactPage.accent}
            />
            <p className="text-base text-brand-ink-body">{contactPage.subtext}</p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-sm sm:text-base font-medium text-brand-ink-primary hover:text-brand-forest"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-btn bg-brand-mint-wash text-brand-forest border border-brand-border-mint">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{contact.email}</span>
              </a>

              {contact.phone && (
                <p className="flex items-center gap-3 text-sm sm:text-base text-brand-ink-body">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-btn bg-brand-mint-wash text-brand-forest border border-brand-border-mint">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{contact.phone}</span>
                </p>
              )}

              {contact.address && (
                <p className="flex items-center gap-3 text-sm sm:text-base text-brand-ink-body">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-btn bg-brand-mint-wash text-brand-forest border border-brand-border-mint">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{contact.address}</span>
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm
              mode="contact"
              submitLabel={contactPage.submitLabel}
              successTitle={contactPage.successTitle}
              successMessage={contactPage.successMessage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
