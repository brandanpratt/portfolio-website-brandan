import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "subtle";

const styles: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  ghost: "border border-fg/80 text-fg hover:bg-fg hover:text-canvas",
  subtle: "px-0 text-fg underline decoration-rule underline-offset-[6px] hover:decoration-accent hover:text-accent",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `inline-flex min-h-[var(--button-height)] cursor-pointer items-center justify-center gap-2 rounded-[var(--button-radius)] px-5 text-sm font-medium transition-colors duration-200 ${styles[variant]} ${className}`;
}

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", className, children, ...props }: Props) {
  return (
    <Link {...props} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={`h-4 w-4 ${className}`}>
      <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}
