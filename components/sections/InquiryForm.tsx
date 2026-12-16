"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteContent } from "@/lib/content";

export type InquiryMode = "volunteer" | "internships" | "contact";

const baseFields = {
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,14}$/, "Please enter a valid phone number."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief message (at least 10 characters)."),
};

const schemas = {
  volunteer: z.object({
    ...baseFields,
    city: z.string().trim().min(2, "Please enter your city."),
    causeInterest: z.string().min(1, "Please select a cause."),
  }),
  internships: z.object({
    ...baseFields,
    collegeOrOrg: z
      .string()
      .trim()
      .min(2, "Please enter your college or organisation."),
    duration: z.string().trim().min(1, "Please enter preferred duration."),
  }),
  contact: z.object({
    ...baseFields,
    subject: z.string().trim().min(2, "Please enter a subject."),
  }),
};

type FormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
  city?: string;
  causeInterest?: string;
  collegeOrOrg?: string;
  duration?: string;
  subject?: string;
};

interface InquiryFormProps {
  mode: InquiryMode;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
}

const inputClass =
  "w-full rounded-btn border border-brand-border-subtle bg-white px-4 py-3 text-sm text-brand-ink-primary placeholder:text-brand-ink-muted transition-all duration-fast focus:border-brand-emerald focus:outline-none focus:ring-2 focus:ring-brand-emerald/30";

const labelClass =
  "block text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink-muted mb-1.5";

export function InquiryForm({
  mode,
  submitLabel,
  successTitle,
  successMessage,
}: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const tickRef = useRef<HTMLDivElement>(null);

  const schema = schemas[mode] as unknown as z.ZodType<FormValues>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
    defaultValues: {
      causeInterest: "general",
    },
  });

  useGSAP(
    () => {
      if (!submitted || !tickRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.fromTo(
        tickRef.current,
        { scale: 0.65, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)" }
      );
    },
    { dependencies: [submitted] }
  );

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formType: mode, ...values }),
    });

    if (!res.ok) {
      setServerError("Something went wrong. Please try again.");
      return;
    }

    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="rounded-frame border border-brand-border-mint bg-brand-mint-wash/60 p-8 sm:p-12 text-center shadow-card">
        <div
          ref={tickRef}
          className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-emerald text-white shadow-cta-mint"
        >
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-3xl font-bold uppercase tracking-tight text-brand-ink-primary">
          {successTitle}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-brand-ink-body max-w-md mx-auto">
          {successMessage}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-brand-forest hover:underline"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-frame border border-brand-border-mint bg-brand-base p-6 sm:p-10 shadow-card-hover space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor={`${mode}-name`} className={labelClass}>
            Full Name
          </label>
          <input
            id={`${mode}-name`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register("name")}
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${mode}-email`} className={labelClass}>
            Email Address
          </label>
          <input
            id={`${mode}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${mode}-phone`} className={labelClass}>
            Phone Number
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        {mode === "volunteer" && (
          <>
            <div>
              <label htmlFor="volunteer-city" className={labelClass}>
                City
              </label>
              <input
                id="volunteer-city"
                type="text"
                placeholder="Your city"
                {...register("city")}
                className={inputClass}
              />
              {errors.city && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="volunteer-cause" className={labelClass}>
                Cause Interest
              </label>
              <select
                id="volunteer-cause"
                {...register("causeInterest")}
                className={inputClass}
              >
                <option value="general">General / Any Cause</option>
                {siteContent.causes.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.causeInterest && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.causeInterest.message}
                </p>
              )}
            </div>
          </>
        )}

        {mode === "internships" && (
          <>
            <div>
              <label htmlFor="intern-org" className={labelClass}>
                College / Organisation
              </label>
              <input
                id="intern-org"
                type="text"
                placeholder="Your college or university"
                {...register("collegeOrOrg")}
                className={inputClass}
              />
              {errors.collegeOrOrg && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.collegeOrOrg.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="intern-duration" className={labelClass}>
                Preferred Duration
              </label>
              <input
                id="intern-duration"
                type="text"
                placeholder="e.g. 4 weeks / 2 months"
                {...register("duration")}
                className={inputClass}
              />
              {errors.duration && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.duration.message}
                </p>
              )}
            </div>
          </>
        )}

        {mode === "contact" && (
          <div className="sm:col-span-2">
            <label htmlFor="contact-subject" className={labelClass}>
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="How can we help?"
              {...register("subject")}
              className={inputClass}
            />
            {errors.subject && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.subject.message}
              </p>
            )}
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor={`${mode}-message`} className={labelClass}>
            Message
          </label>
          <textarea
            id={`${mode}-message`}
            rows={4}
            placeholder="Write your message here..."
            {...register("message")}
            className={inputClass}
          />
          {errors.message && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      {serverError && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex w-full items-center justify-center gap-2 rounded-btn bg-gradient-to-br from-[#4ADE80] via-[#2DD48F] to-[#10B981] px-7 py-3.5 text-sm sm:text-base font-bold text-brand-ink-primary shadow-cta-mint transition-all duration-fast ease-out-expo hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
      >
        <span>{isSubmitting ? "Submitting..." : submitLabel}</span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-fast ease-out-expo group-hover:translate-x-1"
        />
      </button>
    </form>
  );
}
