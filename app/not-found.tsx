import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <section className="pt-36 pb-28 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <SectionHeading
          label="404"
          heading="Page Not"
          accent="Found"
          align="center"
        />
        <p className="text-base sm:text-lg text-brand-ink-body max-w-xl mx-auto">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <Button href="/" variant="primary">
            Return Home
          </Button>
          <Button href="/causes" variant="secondary">
            Explore Causes
          </Button>
        </div>
      </div>
    </section>
  );
}
