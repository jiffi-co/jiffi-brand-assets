import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Jiffi button.
 *
 * Primary is a pill-shaped navy CTA with white text. The signature Jiffi
 * call-to-action treatment (e.g. "Book a clarity call"). Secondary is a
 * ghost/outline variant for lower-emphasis actions. Link is an underlined
 * text treatment for inline use.
 *
 * Requires Tailwind with the Jiffi preset (see tokens/tailwind.preset.ts).
 */

type Variant = "primary" | "secondary" | "link";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-jiffi transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jiffi-blue focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-jiffi-navy text-jiffi-white rounded-jiffi-pill hover:bg-[#1a1147] active:bg-[#08031f]",
  secondary:
    "bg-transparent text-jiffi-navy border border-jiffi-navy rounded-jiffi-pill hover:bg-jiffi-navy hover:text-jiffi-white",
  link:
    "bg-transparent text-jiffi-navy underline underline-offset-4 decoration-1 hover:decoration-2 p-0",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-body",
  lg: "px-7 py-3.5 text-lead",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", icon, className = "", children, ...rest }, ref) => {
    const sizeClasses = variant === "link" ? "" : sizes[size];
    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizeClasses} ${className}`.trim()}
        {...rest}
      >
        {children}
        {icon ? <span aria-hidden="true">{icon}</span> : null}
      </button>
    );
  }
);

Button.displayName = "Button";
