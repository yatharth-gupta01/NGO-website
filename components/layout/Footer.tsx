"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Instagram, Facebook, Linkedin, Youtube, Twitter, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { siteContent, type SocialLink } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const socialIcons: Record<SocialLink["platform"], typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
  twitter: Twitter,
};

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const wordmark = footerRef.current?.querySelector("[data-footer-wordmark]");
        if (!wordmark) return;

        gsap.from(wordmark, {
          yPercent: 45,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wordmark,
            start: "top 95%",
            once: true,
          },
        });
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-brand-border-subtle bg-gradient-to-b from-brand-base to-brand-mint-wash/60 pt-16 pb-8"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Row: Contact, Credentials & Link Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-brand-border-subtle">
          <div className="md:col-span-5 space-y-5">
            <div>
              <div className="flex items-center gap-2.5">
                <Image
                  src={siteContent.brand.logoPath}
                  alt={siteContent.brand.logoAlt}
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain shrink-0 mix-blend-multiply animate-logo-float"
                />
                <p className="font-display text-2xl font-bold uppercase tracking-tight text-brand-ink-primary">
                  {siteContent.brand.name}
                </p>
              </div>
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-brand-ink-body hover:text-brand-forest transition-colors"
              >
                <Mail className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                <span>{siteContent.contact.email}</span>
              </a>
            </div>

            {/* Credentials Badge Row */}
            <div className="flex flex-wrap gap-2" aria-label="Official credentials">
              {siteContent.credentials.map((credential) => (
                <span
                  key={credential}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-border-mint bg-white px-3 py-1 text-xs font-semibold text-brand-ink-primary shadow-sm"
                >
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-brand-emerald"
                    aria-hidden="true"
                  />
                  {credential}
                </span>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {siteContent.footer.socials.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-brand-border-subtle bg-white text-brand-ink-body transition-all duration-fast hover:border-brand-border-mint hover:text-brand-ink-primary hover:-translate-y-0.5"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {siteContent.footer.columns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink-muted mb-4">
                  {column.heading}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-brand-ink-body hover:text-brand-ink-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 py-6 text-xs text-brand-ink-muted">
          <p>{siteContent.footer.copyright}</p>
          <p>{siteContent.brand.domain}</p>
        </div>

        {/* Giant Sliding Wordmark */}
        <div className="overflow-hidden pt-2 select-none" aria-hidden="true">
          <p
            data-footer-wordmark
            className="font-display font-extrabold uppercase leading-[0.82] tracking-tight text-brand-ink-primary/10 text-[20vw] sm:text-[17vw] lg:text-[14rem] text-center"
          >
            {siteContent.footer.wordmark}
          </p>
        </div>
      </div>
    </footer>
  );
}
