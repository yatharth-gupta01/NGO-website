"use client";

import { Reveal } from "@/components/ui/Reveal";
import { siteContent } from "@/lib/content";

export function CommitmentStrip() {
  const { heading, facts } = siteContent.commitmentStrip;

  return (
    <section
      aria-label={heading}
      className="relative z-20 -mt-6 md:-mt-12 rounded-t-frame bg-brand-base/85 backdrop-blur-[2px] border-t border-brand-border-subtle shadow-[0_-12px_36px_rgba(11,59,36,0.08)] py-14 md:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <Reveal className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.98] tracking-tight text-brand-ink-primary">
              {heading}
            </h2>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-8 lg:min-w-[520px]">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-card border border-brand-border-subtle bg-brand-sage-tint/70 px-5 py-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display font-bold text-3xl sm:text-4xl text-brand-warm">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
