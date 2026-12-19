"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { siteContent } from "@/lib/content";

export function ContactSection() {
  const { contactSection, contact } = siteContent;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      aria-label={contactSection.label}
      className="relative py-20 md:py-28 bg-transparent"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              label={contactSection.label}
              heading={contactSection.heading}
              accent={contactSection.accent}
            />

            <Reveal>
              <p className="text-base sm:text-lg text-brand-ink-body max-w-xl">
                {contactSection.description}
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 text-sm sm:text-base font-medium text-brand-ink-primary hover:text-brand-forest transition-colors"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-btn bg-brand-mint-wash text-brand-forest border border-brand-border-mint">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{contact.email}</span>
                </a>

                {contact.phone && (
                  <p className="flex items-center gap-3 text-sm sm:text-base text-brand-ink-body">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-btn bg-brand-mint-wash text-brand-forest border border-brand-border-mint">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{contact.phone}</span>
                  </p>
                )}

                {contact.address && (
                  <p className="flex items-center gap-3 text-sm sm:text-base text-brand-ink-body">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-btn bg-brand-mint-wash text-brand-forest border border-brand-border-mint">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{contact.address}</span>
                  </p>
                )}
              </div>
            </Reveal>
          </div>

          {/* Newsletter Subscribe Form */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-frame border border-brand-border-mint bg-brand-sage-tint/70 p-6 sm:p-10 shadow-card">
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-brand-ink-primary">
                  {contactSection.newsletterHeading}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-brand-ink-body">
                  {contactSection.newsletterSubtext}
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-6 flex items-center gap-3 rounded-card border border-brand-border-mint bg-white p-4 text-sm font-medium text-brand-forest"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-emerald" />
                    <span>{contactSection.newsletterSuccess}</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="mt-6 flex flex-col sm:flex-row gap-3"
                  >
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={contactSection.newsletterPlaceholder}
                      className="flex-1 rounded-btn border border-brand-border-subtle bg-white px-4 py-3 text-sm text-brand-ink-primary placeholder:text-brand-ink-muted focus:border-brand-emerald focus:outline-none focus:ring-2 focus:ring-brand-emerald/30"
                    />
                    <button
                      type="submit"
                      className="rounded-btn bg-brand-ink-dark px-6 py-3 text-sm font-semibold text-white transition-all duration-fast hover:bg-brand-ink-primary active:scale-[0.98]"
                    >
                      {contactSection.newsletterButton}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
