"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ShieldCheck, CheckCircle2, Info, ArrowRight } from "lucide-react";
import { siteContent } from "@/lib/content";
import { initiateDonationPayment, type DonationResult } from "@/lib/payments";

const donateSchema = z.object({
  cause: z.string().min(1, "Please select a fund or cause."),
  amount: z
    .number({ message: "Please enter a valid amount." })
    .min(1, "Minimum donation amount is ₹1."),
  name: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,14}$/, "Please enter a valid phone number."),
  email: z.string().trim().email("Please enter a valid email address."),
});

type DonateFormValues = z.infer<typeof donateSchema>;

export function DonateForm() {
  const searchParams = useSearchParams();
  const causeParam = searchParams.get("cause")?.toLowerCase() ?? "";
  const validCause = siteContent.causes.find((c) => c.slug === causeParam);
  const initialCause = validCause
    ? validCause.slug
    : siteContent.donatePage.generalFundOption.value;

  const [isCustom, setIsCustom] = useState(false);
  const [displayAmount, setDisplayAmount] = useState(1000);
  const [submitResult, setSubmitResult] = useState<DonationResult | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const tweenTarget = useRef({ val: 1000 });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<DonateFormValues>({
    resolver: zodResolver(donateSchema),
    defaultValues: {
      cause: initialCause,
      amount: 1000,
      name: "",
      phone: "",
      email: "",
    },
  });

  const currentAmount = watch("amount") || 0;

  useEffect(() => {
    if (validCause) {
      setValue("cause", validCause.slug);
    }
  }, [validCause, setValue]);

  // Tween the amount displayed on the submit button
  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        tweenTarget.current.val = currentAmount;
        setDisplayAmount(currentAmount);
        return;
      }

      gsap.to(tweenTarget.current, {
        val: currentAmount,
        duration: 0.4,
        ease: "power2.out",
        onUpdate: () => {
          setDisplayAmount(Math.round(tweenTarget.current.val));
        },
      });
    },
    { scope: formRef, dependencies: [currentAmount] }
  );

  const selectPresetAmount = (amount: number, buttonEl: HTMLButtonElement) => {
    setIsCustom(false);
    setValue("amount", amount, { shouldValidate: true });

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!reduced) {
      gsap.fromTo(
        buttonEl,
        { scale: 0.94 },
        { scale: 1, duration: 0.32, ease: "back.out(2)" }
      );
    }
  };

  const onSubmit = async (values: DonateFormValues) => {
    const result = await initiateDonationPayment(values);
    setSubmitResult(result);
  };

  const { donatePage } = siteContent;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-frame border border-brand-border-mint bg-brand-base p-6 sm:p-10 shadow-card-hover space-y-7"
    >
      {/* Designate To */}
      <div>
        <label
          htmlFor="donate-cause"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink-muted mb-2"
        >
          Designate to
        </label>
        <select
          id="donate-cause"
          {...register("cause")}
          className="w-full rounded-btn border border-brand-border-subtle bg-brand-sage-tint/50 px-4 py-3 text-sm sm:text-base font-medium text-brand-ink-primary focus:border-brand-emerald focus:outline-none focus:ring-2 focus:ring-brand-emerald/30"
        >
          <option value={donatePage.generalFundOption.value}>
            {donatePage.generalFundOption.label}
          </option>
          {siteContent.causes.map((cause) => (
            <option key={cause.slug} value={cause.slug}>
              {cause.name}
            </option>
          ))}
        </select>
        {errors.cause && (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            {errors.cause.message}
          </p>
        )}
      </div>

      {/* Amount Chips + Custom Amount (Monthly hidden) */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink-muted mb-3">
          Select Amount (One-Time)
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {donatePage.amounts.map((opt) => {
            const active = !isCustom && currentAmount === opt.amount;
            return (
              <button
                key={opt.amount}
                type="button"
                onClick={(e) => selectPresetAmount(opt.amount, e.currentTarget)}
                aria-pressed={active}
                className={`flex flex-col items-start rounded-card border px-4 py-3 text-left transition-colors ${
                  active
                    ? "border-brand-emerald bg-brand-mint-wash text-brand-ink-primary shadow-sm"
                    : "border-brand-border-subtle bg-white text-brand-ink-body hover:border-brand-border-mint"
                }`}
              >
                <span className="font-display text-2xl font-bold tracking-tight">
                  {opt.label}
                </span>
                {opt.impactText && opt.impactText.trim().length > 0 && (
                  <span className="mt-1 text-xs text-brand-ink-muted">
                    {opt.impactText}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsCustom(true)}
            aria-pressed={isCustom}
            className={`flex flex-col items-start justify-center rounded-card border px-4 py-3 text-left transition-colors ${
              isCustom
                ? "border-brand-emerald bg-brand-mint-wash text-brand-ink-primary shadow-sm"
                : "border-brand-border-subtle bg-white text-brand-ink-body hover:border-brand-border-mint"
            }`}
          >
            <span className="font-display text-xl font-bold uppercase tracking-tight">
              Custom
            </span>
          </button>
        </div>

        {isCustom && (
          <div className="mt-3">
            <label htmlFor="custom-amount" className="sr-only">
              Custom amount in INR
            </label>
            <input
              id="custom-amount"
              type="number"
              min={1}
              step={1}
              placeholder="Enter custom amount (₹)"
              {...register("amount", { valueAsNumber: true })}
              className="w-full rounded-btn border border-brand-border-subtle bg-white px-4 py-3 text-sm sm:text-base text-brand-ink-primary focus:border-brand-emerald focus:outline-none focus:ring-2 focus:ring-brand-emerald/30"
            />
          </div>
        )}

        {errors.amount && (
          <p className="mt-1.5 text-xs font-medium text-red-600">
            {errors.amount.message}
          </p>
        )}
      </div>

      {/* Donor Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="donor-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink-muted mb-1.5"
          >
            Full Name
          </label>
          <input
            id="donor-name"
            type="text"
            autoComplete="name"
            {...register("name")}
            placeholder="Your full name"
            className="w-full rounded-btn border border-brand-border-subtle bg-white px-4 py-3 text-sm text-brand-ink-primary focus:border-brand-emerald focus:outline-none focus:ring-2 focus:ring-brand-emerald/30"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="donor-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink-muted mb-1.5"
          >
            Phone Number
          </label>
          <input
            id="donor-phone"
            type="tel"
            autoComplete="tel"
            {...register("phone")}
            placeholder="+91 98765 43210"
            className="w-full rounded-btn border border-brand-border-subtle bg-white px-4 py-3 text-sm text-brand-ink-primary focus:border-brand-emerald focus:outline-none focus:ring-2 focus:ring-brand-emerald/30"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="donor-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink-muted mb-1.5"
          >
            Email Address
          </label>
          <input
            id="donor-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            placeholder="you@example.com"
            className="w-full rounded-btn border border-brand-border-subtle bg-white px-4 py-3 text-sm text-brand-ink-primary focus:border-brand-emerald focus:outline-none focus:ring-2 focus:ring-brand-emerald/30"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Submit Button with Tweened Amount */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex w-full items-center justify-center gap-2.5 rounded-btn bg-gradient-to-br from-[#4ADE80] via-[#2DD48F] to-[#10B981] px-7 py-4 text-base font-bold text-brand-ink-primary shadow-cta-mint transition-all duration-fast ease-out-expo hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
      >
        <span className="tabular-nums">
          {isSubmitting
            ? "Preparing..."
            : `Donate ₹${Math.max(0, displayAmount).toLocaleString("en-IN")}`}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-fast ease-out-expo group-hover:translate-x-1"
        />
      </button>

      {submitResult && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-card border border-brand-border-mint bg-brand-mint-wash p-4 text-sm text-brand-ink-primary"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-emerald mt-0.5" />
          <div>
            <p className="font-semibold">{submitResult.message}</p>
            <p className="mt-0.5 text-xs text-brand-ink-muted">
              Reference: {submitResult.referenceId}
            </p>
          </div>
        </div>
      )}

      {/* 80G Benefit, Credentials Badges & Payment Provider Note */}
      <div className="space-y-4 pt-4 border-t border-brand-border-subtle">
        <p className="text-xs sm:text-sm text-brand-ink-body leading-relaxed">
          {donatePage.taxBenefitNote}
        </p>

        <div className="flex flex-wrap gap-2" aria-label="Credentials">
          {siteContent.credentials.map((cred) => (
            <span
              key={cred}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-border-mint bg-brand-sage-tint px-3 py-1 text-xs font-semibold text-brand-ink-primary"
            >
              <ShieldCheck
                className="h-3.5 w-3.5 text-brand-emerald"
                aria-hidden="true"
              />
              {cred}
            </span>
          ))}
        </div>

        <p className="flex items-start gap-2 text-xs text-brand-ink-muted">
          <Info className="h-4 w-4 shrink-0 text-brand-forest mt-0.5" aria-hidden="true" />
          <span>{donatePage.paymentProviderNote}</span>
        </p>
      </div>
    </form>
  );
}
