import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/lib/content";

export function generateStaticParams() {
  return siteContent.events.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = siteContent.events.find((e) => e.slug === slug);
  if (!event) return {};
  return {
    title: event.title,
    description: event.description,
    openGraph: {
      title: `${event.title} | ${siteContent.brand.name}`,
      description: event.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

function isUpcomingEvent(isoDate: string): boolean {
  const eventTime = Date.parse(isoDate);
  if (Number.isNaN(eventTime)) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return eventTime >= today.getTime();
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = siteContent.events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  const upcoming = isUpcomingEvent(event.isoDate);

  return (
    <section className="pt-32 pb-24 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold ${
              upcoming
                ? "bg-brand-mint-glow text-brand-ink-primary border border-brand-border-mint"
                : "bg-brand-sage-tint text-brand-ink-muted border border-brand-border-subtle"
            }`}
          >
            {upcoming ? "Upcoming" : "Past"}
          </span>

          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-ink-muted">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            {event.displayDate}
          </span>

          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-forest">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {event.place}
          </span>
        </div>

        <SectionHeading heading={event.title} />

        <Reveal className="space-y-4">
          <p className="text-base sm:text-lg leading-relaxed text-brand-ink-body">
            {event.description}
          </p>
          {event.details?.map((p, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg leading-relaxed text-brand-ink-body"
            >
              {p}
            </p>
          ))}
        </Reveal>

        <div className="pt-4 flex flex-wrap gap-3.5">
          <Button href="/events" variant="secondary">
            Back to events
          </Button>
          <Button href="/volunteer" variant="primary">
            Volunteer with us
          </Button>
        </div>
      </div>
    </section>
  );
}
