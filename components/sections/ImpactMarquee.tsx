"use client";

import { siteContent } from "@/lib/content";

const marqueeItems = [
  ...siteContent.causes.map((c) => c.name),
  "EST. 2020",
  "BILASPUR",
  "PAN INDIA",
  "SECTION 8",
];

export function ImpactMarquee() {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="relative z-20 w-full overflow-hidden bg-[#0B3B24] py-4 border-y border-emerald-400/20 select-none"
    >
      <div className="animate-marquee items-center">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-6 px-6 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-emerald-50 whitespace-nowrap"
          >
            <span>{label}</span>
            <span className="h-2 w-2 rounded-full bg-[#FB923C]" />
          </span>
        ))}
      </div>
    </div>
  );
}
