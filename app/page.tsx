import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { HighlightPill } from "@/components/ui/HighlightPill";
import { siteContent } from "@/lib/content";

export default function HomePage() {
  return (
    <section className="relative pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <Reveal>
        <SectionHeading
          label={siteContent.brand.name}
          heading="Shared Layer"
          accent="Ready"
        />
        <p className="mt-6 max-w-2xl text-base text-brand-ink-body">
          Foundation shared components, Lenis smooth scroll, and GSAP ScrollTrigger are configured.{" "}
          <HighlightPill text="InAmigos" tone="mint" />
          {" "}Live-site copy and authentic photos will populate once Chrome remote debugging is enabled.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={siteContent.nav.donateCta.href} variant="primary">
            {siteContent.nav.donateCta.label}
          </Button>
          <Button href="/about" variant="secondary">
            About
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
