import type { HTMLAttributes, ReactNode } from "react";

/**
 * Jiffi card.
 *
 * Light-blue service card pattern from jiffi.co: Blue Tint 3 background,
 * navy text, gentle rounded corners, optional character illustration in
 * the bottom-right. Swap `tone` for the white or off-white variants.
 */

type Tone = "blue-tint" | "off-white" | "white" | "navy";

const tones: Record<Tone, string> = {
  "blue-tint": "bg-jiffi-blue-3 text-jiffi-navy",
  "off-white": "bg-jiffi-off-white text-jiffi-navy",
  white:       "bg-jiffi-white text-jiffi-navy border border-[#E2E2EA]",
  navy:        "bg-jiffi-navy text-jiffi-blue-3",
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
  character?: ReactNode;
  title?: string;
  body?: ReactNode;
}

export function Card({ tone = "blue-tint", character, title, body, className = "", children, ...rest }: CardProps) {
  return (
    <div
      className={`relative rounded-jiffi-lg shadow-jiffi-card p-6 sm:p-8 overflow-hidden ${tones[tone]} ${className}`.trim()}
      {...rest}
    >
      {title ? (
        <h3 className="font-serif text-h3 leading-tight mb-3">{title}</h3>
      ) : null}
      {body ? <p className="text-body">{body}</p> : null}
      {children}
      {character ? (
        <div className="absolute bottom-0 right-0 w-24 h-24 sm:w-32 sm:h-32 translate-x-4 translate-y-4 pointer-events-none">
          {character}
        </div>
      ) : null}
    </div>
  );
}
