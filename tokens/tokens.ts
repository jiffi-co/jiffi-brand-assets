/**
 * Jiffi design tokens as typed TypeScript exports.
 *
 * Usage:
 *   import { jiffi, JiffiColor } from "@jiffi/brand-assets/tokens/tokens";
 *   const bg = jiffi.color.blue;
 *
 * For CSS-in-JS, each palette value is a hex string. For use with
 * PptxGenJS, strip the leading "#" or use `jiffi.colorNoHash`.
 */

export const jiffi = {
  color: {
    navy:       "#0F063C",
    blue:       "#599CFF",
    yellow:     "#FFF58A",
    offWhite:   "#F4F4F4",
    white:      "#FFFFFF",
    coal:       "#171717",
    blueTint1:  "#82B5FF",
    blueTint2:  "#ACCDFF",
    blueTint3:  "#D5E6FF",
    yellowTint1:"#FFF8A7",
    yellowTint2:"#FFFAC4",
    yellowTint3:"#FFFDE2",
    peppermint: "#9EF2BC",
    lavender:   "#D3C2FF",
  },

  /** Same palette without `#`, convenient for PptxGenJS and similar APIs. */
  colorNoHash: {
    navy:       "0F063C",
    blue:       "599CFF",
    yellow:     "FFF58A",
    offWhite:   "F4F4F4",
    white:      "FFFFFF",
    coal:       "171717",
    blueTint1:  "82B5FF",
    blueTint2:  "ACCDFF",
    blueTint3:  "D5E6FF",
    yellowTint1:"FFF8A7",
    yellowTint2:"FFFAC4",
    yellowTint3:"FFFDE2",
  },

  semantic: {
    background: {
      default:        "#FFFFFF",
      muted:          "#F4F4F4",
      brand:          "#599CFF",
      brandInverse:   "#0F063C",
      highlight:      "#FFF58A",
    },
    text: {
      default:        "#0F063C",
      muted:          "#4A4366",
      inverse:        "#FFFFFF",
      inverseMuted:   "#D5E6FF",
      onBrand:        "#0F063C",
    },
    border: {
      default:        "#E2E2EA",
      strong:         "#0F063C",
    },
  },

  mode: {
    playful:      { background: "#599CFF", foreground: "#0F063C" },
    professional: { background: "#0F063C", foreground: "#D5E6FF" },
  },

  font: {
    family: {
      serif:     "'Simula', Georgia, 'Times New Roman', serif",
      sans:      "'Satoshi', 'Plus Jakarta Sans', Arial, sans-serif",
      googleAltSerif: "Ovo, Georgia, serif",
      googleAltSans:  "'Plus Jakarta Sans', Arial, sans-serif",
    },
    weight: {
      light:   300,
      regular: 400,
      medium:  500,
      bold:    700,
      black:   900,
    },
    letterSpacing: "-0.01em",
    lineHeight: {
      tight:   1.1,
      heading: 1.2,
      body:    1.3125,
      relaxed: 1.5,
    },
    size: {
      display: "4rem",
      h1:      "3rem",
      h2:      "2.25rem",
      h3:      "1.75rem",
      h4:      "1.375rem",
      lead:    "1.25rem",
      body:    "1rem",
      small:   "0.875rem",
      caption: "0.75rem",
    },
  },

  radius: {
    sm:   "0.375rem",
    md:   "0.75rem",
    lg:   "1.25rem",
    xl:   "2rem",
    pill: "9999px",
  },

  spacing: {
    0:  "0",
    1:  "0.25rem",
    2:  "0.5rem",
    3:  "0.75rem",
    4:  "1rem",
    5:  "1.5rem",
    6:  "2rem",
    7:  "3rem",
    8:  "4rem",
    9:  "6rem",
    10: "8rem",
  },

  shadow: {
    card:     "0 2px 6px rgba(0, 0, 0, 0.10)",
    elevated: "0 8px 24px rgba(15, 6, 60, 0.12)",
  },
} as const;

export type JiffiColor = keyof typeof jiffi.color;
export type JiffiMode = keyof typeof jiffi.mode;
export type JiffiFontWeight = keyof typeof jiffi.font.weight;
export type JiffiRadius = keyof typeof jiffi.radius;
