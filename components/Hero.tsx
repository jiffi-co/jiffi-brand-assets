import type { ReactNode } from "react";
import { Button } from "./Button";

/**
 * Jiffi hero.
 *
 * The canonical homepage hero: large Simula headline, supporting line in
 * Satoshi, primary pill CTA, optional wry aside beneath. Centred, with
 * generous vertical whitespace. Mirrors the "Chaos out. Clarity in."
 * treatment from jiffi.co.
 */

export interface HeroProps {
  eyebrow?: string;
  heading: ReactNode;
  sub?: ReactNode;
  body?: ReactNode;
  cta?: { label: string; href?: string };
  aside?: string;
}

export function Hero({ eyebrow, heading, sub, body, cta, aside }: HeroProps) {
  return (
    <section className="bg-jiffi-white text-jiffi-navy">
      <div className="mx-auto max-w-4xl px-6 py-24 sm:py-32 text-center">
        {eyebrow ? (
          <p className="font-sans text-small uppercase tracking-widest text-jiffi-navy/70 mb-4">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-serif text-display leading-tight tracking-jiffi mb-6">
          {heading}
        </h1>
        {sub ? (
          <p className="font-sans text-lead leading-relaxed mb-4">{sub}</p>
        ) : null}
        {body ? (
          <p className="font-sans text-body leading-relaxed max-w-2xl mx-auto mb-8">
            {body}
          </p>
        ) : null}
        {cta ? (
          <Button
            variant="primary"
            size="lg"
            onClick={cta.href ? () => { window.location.href = cta.href!; } : undefined}
          >
            {cta.label}
          </Button>
        ) : null}
        {aside ? (
          <p className="font-sans text-small italic text-jiffi-navy/70 mt-6">
            {aside}
          </p>
        ) : null}
      </div>
    </section>
  );
}
