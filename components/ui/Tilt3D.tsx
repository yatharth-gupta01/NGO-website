"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface Tilt3DProps {
  children: ReactNode;
  maxTilt?: number;
  perspective?: number;
  glare?: boolean;
  className?: string;
}

/**
 * Lightweight GPU-only 3D tilt wrapper (rotateX/rotateY/scale + glare opacity/transform).
 * Automatically disabled below 768px, on touch devices, and under prefers-reduced-motion.
 */
export function Tilt3D({
  children,
  maxTilt = 7,
  perspective = 1000,
  glare = true,
  className = "",
}: Tilt3DProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
        () => {
          const outer = outerRef.current;
          const inner = innerRef.current;
          const glareEl = glareRef.current;
          if (!outer || !inner) return;

          const rotX = gsap.quickTo(inner, "rotateX", {
            duration: 0.45,
            ease: "power2.out",
          });
          const rotY = gsap.quickTo(inner, "rotateY", {
            duration: 0.45,
            ease: "power2.out",
          });
          const scaleTo = gsap.quickTo(inner, "scale", {
            duration: 0.4,
            ease: "power2.out",
          });
          const glareX = glareEl
            ? gsap.quickTo(glareEl, "xPercent", { duration: 0.45, ease: "power2.out" })
            : null;
          const glareY = glareEl
            ? gsap.quickTo(glareEl, "yPercent", { duration: 0.45, ease: "power2.out" })
            : null;
          const glareOpacity = glareEl
            ? gsap.quickTo(glareEl, "opacity", { duration: 0.35, ease: "power2.out" })
            : null;

          const onMove = (e: MouseEvent) => {
            const rect = outer.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;

            rotX(-py * maxTilt * 2);
            rotY(px * maxTilt * 2);
            scaleTo(1.018);

            if (glareX && glareY && glareOpacity) {
              glareX(px * 45);
              glareY(py * 45);
              glareOpacity(0.28);
            }
          };

          const onLeave = () => {
            rotX(0);
            rotY(0);
            scaleTo(1);
            if (glareOpacity) glareOpacity(0);
          };

          outer.addEventListener("mousemove", onMove, { passive: true });
          outer.addEventListener("mouseleave", onLeave);

          return () => {
            outer.removeEventListener("mousemove", onMove);
            outer.removeEventListener("mouseleave", onLeave);
          };
        }
      );
    },
    { scope: outerRef }
  );

  return (
    <div
      ref={outerRef}
      style={{ perspective: `${perspective}px` }}
      className={className}
    >
      <div
        ref={innerRef}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full will-change-transform transition-transform duration-fast active:scale-[0.985] md:active:scale-100"
      >
        {children}
        {glare && (
          <div
            ref={glareRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none hidden md:block absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.65)_0%,transparent_65%)] will-change-transform"
          />
        )}
      </div>
    </div>
  );
}
