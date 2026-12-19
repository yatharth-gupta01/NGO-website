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
          <div className="relative overflow-hidden rounded-frame border border-emerald-400/30 bg-[radial-gradient(circle_at_90%_15%,rgba(52,211,153,0.28)_0%,transparent_45%),radial-gradient(circle_at_10%_85%,rgba(234,122,46,0.22)_0%,transparent_45%),linear-gradient(135deg,#0B3B24_0%,#0F291E_100%)] p-8 sm:p-12 md:p-16 shadow-[0_28px_70px_-16px_rgba(11,59,36,0.38)] text-white">
            {/* Soft ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-mint/25 blur-3xl"
            />

            <div className="relative z-10 max-w-3xl">
              <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.98] tracking-tight text-white">
                {heading}{" "}
                <span className="text-[#4ADE80]">{accent}</span>
              </h2>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button href={donateCta.href} variant="primary" size="lg">
                  {donateCta.label}
                </Button>
                <Button
                  href={volunteerCta.href}
                  variant="secondary"
                  size="lg"
                  className="!bg-white/10 !border-emerald-300/35 !text-white hover:!bg-white/20"
                >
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-50"
                  >
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                    {credential}
                  </span>
                ))}
              </div>
            </div>

            {/* Three-Step Donate Strip */}
            <div className="relative z-10 mt-10 pt-8 border-t border-emerald-300/20 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {steps.map((item) => (
                <Tilt3D key={item.step} maxTilt={8} className="rounded-card">
                  <div className="h-full rounded-card border border-emerald-300/25 bg-white/10 p-5 backdrop-blur-sm">
                    <span className="font-display text-3xl font-bold text-[#FB923C]">
                      {item.step}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-emerald-50/80">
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
