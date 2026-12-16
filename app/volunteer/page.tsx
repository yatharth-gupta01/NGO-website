import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { siteContent } from "@/lib/content";

export default function VolunteerPage() {
  const { volunteerPage } = siteContent;

  return (
    <section className="pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={volunteerPage.label}
          heading={volunteerPage.heading}
          accent={volunteerPage.accent}
          align="center"
        />
        <p className="mt-4 text-center text-base text-brand-ink-body">
          {volunteerPage.subtext}
        </p>

        <div className="mt-10">
          <InquiryForm
            mode="volunteer"
            submitLabel={volunteerPage.submitLabel}
            successTitle={volunteerPage.successTitle}
            successMessage={volunteerPage.successMessage}
          />
        </div>
      </div>
    </section>
  );
}
