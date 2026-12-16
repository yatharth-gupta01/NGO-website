import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { JoinBanner } from "@/components/sections/JoinBanner";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: siteContent.eventsSection.label,
  description: `${siteContent.eventsSection.heading} ${siteContent.eventsSection.accent}`,
  openGraph: {
    title: `${siteContent.eventsSection.label} | ${siteContent.brand.name}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

function isUpcomingEvent(isoDate: string): boolean {
  const eventTime = Date.parse(isoDate);
  if (Number.isNaN(eventTime)) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return eventTime >= today.getTime();
}

export default function EventsPage() {
  const { eventsSection, events } = siteContent;

  const sortedEvents = [...events].sort((a, b) => {
    const da = Date.parse(a.isoDate) || 0;
    const db = Date.parse(b.isoDate) || 0;
    return db - da;
  });

  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-b from-brand-mint-wash/60 via-brand-base to-brand-base">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label={eventsSection.label}
            heading={eventsSection.heading}
            accent={eventsSection.accent}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedEvents.map((event, idx) => {
              const upcoming = isUpcomingEvent(event.isoDate);

              return (
                <Reveal key={event.slug} delay={idx * 0.06}>
                  <Link
                    href={`/events/${event.slug}`}
                    className="group flex h-full flex-col justify-between rounded-card border border-brand-border-subtle bg-brand-base p-6 shadow-card transition-all duration-fast ease-out-expo hover:-translate-y-1.5 hover:border-brand-border-mint hover:shadow-card-hover"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold ${
                            upcoming
                              ? "bg-brand-mint-glow text-brand-ink-primary border border-brand-border-mint"
                              : "bg-brand-sage-tint text-brand-ink-muted border border-brand-border-subtle"
                          }`}
                        >
                          {upcoming ? "Upcoming" : "Past"}
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-ink-muted">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {event.displayDate}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brand-ink-primary">
                        {event.title}
                      </h2>

                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-brand-forest">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{event.place}</span>
                      </p>

                      <p className="mt-3 text-sm sm:text-base text-brand-ink-body line-clamp-2">
                        {event.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-brand-border-subtle flex items-center justify-between text-sm font-semibold text-brand-forest">
                      <span>View event</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-fast ease-out-expo group-hover:translate-x-1.5"
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <JoinBanner />
    </>
  );
}
