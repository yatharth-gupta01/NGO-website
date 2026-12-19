"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { siteContent } from "@/lib/content";

function isUpcomingEvent(isoDate: string): boolean {
  const eventTime = Date.parse(isoDate);
  if (Number.isNaN(eventTime)) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return eventTime >= today.getTime();
}

export function EventsSection() {
  const { eventsSection, events } = siteContent;

  return (
    <section
      aria-label={eventsSection.label}
      className="relative py-20 md:py-28 bg-brand-mint-wash/35"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeading
            label={eventsSection.label}
            heading={eventsSection.heading}
            accent={eventsSection.accent}
          />
          <Button href={eventsSection.viewAllHref} variant="secondary" size="sm">
            {eventsSection.viewAllLabel}
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, idx) => {
            const upcoming = isUpcomingEvent(event.isoDate);

            return (
              <Reveal key={event.slug} delay={idx * 0.08}>
                <Tilt3D maxTilt={6} className="h-full rounded-card">
                  <Link
                    href={`/events/${event.slug}`}
                    className="group flex h-full flex-col justify-between rounded-card border border-brand-border-subtle bg-brand-base p-6 shadow-card transition-all duration-fast ease-out-expo hover:border-brand-border-mint hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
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

                      <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brand-ink-primary">
                        {event.title}
                      </h3>

                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-brand-forest">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{event.place}</span>
                      </p>

                      <p className="mt-3 text-sm sm:text-base text-brand-ink-body line-clamp-2 [overflow-wrap:anywhere]">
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
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
