import type { ImgHTMLAttributes } from "react";

/**
 * Jiffi character illustrations.
 *
 * Chaos and Clarity are the two yellow mascots embodying the narrative arc.
 *
 * Rules (non-negotiable):
 * - Always yellow. Never recoloured.
 * - Never rotated, flipped, or stretched.
 * - Navy outlines stay navy.
 * - Can appear solo or together.
 *
 * These components render the SVG files from ../characters/svg via <img>
 * so they stay optimised. If you need inline SVG (to theme outline colour
 * or animate), import the file directly:
 *   import chaos from "@jiffi/brand-assets/characters/svg/chaos-standing.svg";
 */

type CharacterProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">;

export function ChaosCharacter(props: CharacterProps) {
  return (
    <img
      src="/characters/svg/chaos-standing.svg"
      alt="Chaos, the spiky yellow character representing the messy state before Jiffi"
      {...props}
    />
  );
}

export function ClarityCharacter(props: CharacterProps) {
  return (
    <img
      src="/characters/svg/clarity-standing.svg"
      alt="Clarity, the smooth yellow character with a star, representing the outcome after Jiffi"
      {...props}
    />
  );
}
