import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-[#4ADE80] via-[#2DD48F] to-[#10B981] text-brand-ink-primary font-semibold shadow-cta-mint hover:brightness-105",
  secondary:
    "bg-brand-base border border-brand-border-subtle text-brand-ink-primary font-medium shadow-card hover:border-brand-border-mint hover:bg-brand-mint-wash/60",
  ghost:
    "bg-transparent text-brand-ink-primary font-medium hover:bg-brand-mint-wash",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-6 py-2.5 text-sm md:text-base gap-2",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  showArrow = true,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    "group inline-flex items-center justify-center rounded-btn",
    "transition-all duration-fast ease-out-expo",
    "active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-fast ease-out-expo group-hover:translate-x-1"
        />
      )}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
