"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const orbs = [
  { left: "6%", size: 120, color: "rgba(52,211,153,0.34)", dur: "14s", delay: "0s" },
  { left: "18%", size: 70, color: "rgba(251,146,60,0.26)", dur: "18s", delay: "-4s" },
  { left: "34%", size: 150, color: "rgba(167,243,208,0.42)", dur: "22s", delay: "-9s" },
  { left: "52%", size: 90, color: "rgba(16,185,129,0.26)", dur: "16s", delay: "-2s" },
  { left: "68%", size: 130, color: "rgba(251,146,60,0.20)", dur: "20s", delay: "-7s" },
  { left: "82%", size: 80, color: "rgba(52,211,153,0.34)", dur: "15s", delay: "-11s" },
  { left: "92%", size: 110, color: "rgba(167,243,208,0.38)", dur: "19s", delay: "-5s" },
];

export function AmbientBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const glow = cursorGlowRef.current;
          if (!glow) return;

          const xTo = gsap.quickTo(glow, "x", { duration: 0.55, ease: "power2.out" });
          const yTo = gsap.quickTo(glow, "y", { duration: 0.55, ease: "power2.out" });

          const onMove = (e: MouseEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
          };

          window.addEventListener("mousemove", onMove, { passive: true });
          return () => window.removeEventListener("mousemove", onMove);
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 1. Aurora Mesh Blobs */}
      <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.24)_0%,transparent_70%)] animate-aurora-a" />
      <div className="absolute top-[28%] -right-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.18)_0%,transparent_70%)] animate-aurora-b" />
      <div className="absolute bottom-[-120px] left-[22%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.20)_0%,transparent_70%)] animate-aurora-a" />

      {/* 2. Cursor-Following Rich Emerald Green Spotlight (desktop/pointer) */}
      <div
        ref={cursorGlowRef}
        className="hidden md:block absolute -top-[230px] -left-[230px] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(5,150,105,0.42)_0%,rgba(21,128,61,0.28)_34%,rgba(16,185,129,0.14)_56%,transparent_72%)] will-change-transform"
      />

      {/* 3. Rising Bokeh Particles */}
      {orbs.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: orb.left,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 72%)`,
            animation: `orbRise ${orb.dur} linear ${orb.delay} infinite`,
            willChange: "transform, opacity",
          }}
        />
      ))}

      {/* 4. Flowing SVG Wave Ribbons */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-50 animate-wave-shift"
      >
        <path
          d="M0,260 C280,120 560,400 880,240 C1140,110 1300,260 1440,180 L1440,900 L0,900 Z"
          fill="rgba(209,250,229,0.48)"
        />
        <path
          d="M0,440 C320,300 620,580 960,420 C1200,300 1340,410 1440,360 L1440,900 L0,900 Z"
          fill="rgba(167,243,208,0.32)"
        />
        <path
          d="M0,620 C360,520 680,720 1040,590 C1240,520 1350,600 1440,560 L1440,900 L0,900 Z"
          fill="rgba(251,146,60,0.10)"
        />
      </svg>
    </div>
  );
}
