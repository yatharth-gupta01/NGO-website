"use client";

import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { siteContent } from "@/lib/content";

export function JoinBanner() {
  const { heading, accent, donateCta, volunteerCta, steps } =
    siteContent.joinBanner;

  return (
    <section
      aria-label={`${heading} ${accent}`}
      className="relative py-16 md:py-24 bg-brand-base"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-frame border border-brand-border-mint bg-gradient-to-br from-brand-mint-wash via-brand-sage-tint to-brand-mint-glow/70 p-8 sm:p-12 md:p-16 shadow-card-hover">
            {/* Soft ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-mint/20 blur-3xl"
            />

            <div className="relative z-10 max-w-3xl">
              <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.98] tracking-tight text-brand-ink-primary">
                {heading}{" "}
                <span className="text-brand-forest">{accent}</span>
              </h2>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button href={donateCta.href} variant="primary" size="lg">
                  {donateCta.label}
                </Button>
                <Button href={volunteerCta.href} variant="secondary" size="lg">
                  {volunteerCta.label}
                </Button>
              </div>

              {/* Credentials Badge Row */}
              <div
                className="mt-8 flex flex-wrap gap-2"
                aria-label="Foundation credentials"
              >
                {siteContent.credentials.map((credential) => (
                  <span
                    key={credential}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-border-mint bg-white/90 px-3.5 py-1 text-xs font-semibold text-brand-ink-primary shadow-sm"
                  >
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-brand-emerald"
                      aria-hidden="true"
                    />
                    {credential}
                  </span>
                ))}
              </div>
            </div>

            {/* Three-Step Donate Strip */}
            <div className="relative z-10 mt-10 pt-8 border-t border-brand-border-mint/70 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {steps.map((item) => (
                <Tilt3D key={item.step} maxTilt={6} className="rounded-card">
                  <div className="h-full rounded-card border border-brand-border-mint/70 bg-white/85 p-5 backdrop-blur-sm shadow-card">
                    <span className="font-display text-2xl font-bold text-brand-warm">
                      {item.step}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-tight text-brand-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-brand-ink-body">
                      {item.description}
                    </p>
                  </div>
                </Tilt3D>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
