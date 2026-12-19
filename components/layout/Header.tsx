"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Heart } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { siteContent } from "@/lib/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0);
      setScrolled(currentY > 24);

      if (mobileOpen) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY > 120 && currentY > lastScrollY.current) {
        setHidden(true);
      } else if (currentY < lastScrollY.current || currentY <= 24) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useGSAP(
    () => {
      if (!mobileOpen) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = mobileMenuRef.current?.querySelectorAll("[data-mobile-link]");
        if (!items?.length) return;

        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: "power3.out",
          }
        );
      });
    },
    { scope: mobileMenuRef, dependencies: [mobileOpen] }
  );

  return (
    <>
      {/* Razor-thin GPU-only scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] pointer-events-none bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#34D399] via-[#10B981] to-[#EA7A2E] will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-base ease-out-expo ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-3 md:pt-4">
          <div
            className={`flex items-center justify-between px-4 sm:px-6 py-3 transition-all duration-base ease-out-expo ${
              scrolled
                ? "rounded-nav bg-white sm:bg-white/95 sm:backdrop-blur-md shadow-nav border border-brand-border-subtle"
                : "rounded-nav bg-transparent border border-transparent"
            }`}
          >
            {/* Official unchanged InAmigos Foundation logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-brand-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald rounded-btn"
            >
              <Image
                src={siteContent.brand.logoPath}
                alt={siteContent.brand.logoAlt}
                width={44}
                height={44}
                priority
                className="h-11 w-11 object-contain shrink-0 animate-logo-float"
              />
              <span>{siteContent.brand.name}</span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6"
            >
              {siteContent.nav.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-brand-ink-body hover:text-brand-ink-primary transition-colors duration-fast"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Donate CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href={siteContent.nav.donateCta.href}
                className="hidden sm:inline-flex items-center gap-2 rounded-btn bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-fast ease-out-expo hover:bg-[#9A3412] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                <span>{siteContent.nav.donateCta.label}</span>
              </Link>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-btn border border-brand-border-subtle bg-white/90 text-brand-ink-primary transition-colors hover:bg-brand-mint-wash"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-brand-mint-wash/95 backdrop-blur-lg px-6 pt-24 pb-10 lg:hidden"
        >
          <nav aria-label="Mobile links" className="flex flex-col gap-4">
            {siteContent.nav.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-mobile-link
                onClick={() => setMobileOpen(false)}
                className="font-display text-3xl font-bold uppercase tracking-tight text-brand-ink-primary hover:text-brand-forest transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div data-mobile-link className="pt-6 border-t border-brand-border-mint">
            <Link
              href={siteContent.nav.donateCta.href}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-btn bg-[#C2410C] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>{siteContent.nav.donateCta.label}</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
