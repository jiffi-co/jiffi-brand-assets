import { Button } from "./Button";

/**
 * Jiffi CTA section.
 *
 * Large light-blue rounded rectangle with a serif headline, supporting
 * body, and the primary CTA button. Use at the bottom of pages to close
 * with the "Book a clarity call" invitation. Pair with a Clarity/Chaos
 * character SVG placed at the right or left edge for extra personality.
 */

export interface CTASectionProps {
  headline: string;
  body?: string;
  cta: { label: string; href?: string };
  character?: React.ReactNode;
}

export function CTASection({ headline, body, cta, character }: CTASectionProps) {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl rounded-jiffi-xl bg-jiffi-blue-3 text-jiffi-navy px-8 py-16 sm:py-20 relative overflow-hidden">
        {character ? (
          <div className="absolute right-6 bottom-0 w-32 sm:w-48 pointer-events-none">
            {character}
          </div>
        ) : null}
        <div className="relative max-w-2xl">
          <h2 className="font-serif text-h1 leading-tight tracking-jiffi mb-4">
            {headline}
          </h2>
          {body ? (
            <p className="font-sans text-lead leading-relaxed mb-6">{body}</p>
          ) : null}
          <Button
            variant="primary"
            size="lg"
            onClick={cta.href ? () => { window.location.href = cta.href!; } : undefined}
          >
            {cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
