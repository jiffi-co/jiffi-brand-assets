/**
 * Jiffi Tailwind preset.
 *
 * Usage in your project's tailwind.config.ts:
 *
 *   import jiffiPreset from "@jiffi/brand-assets/tokens/tailwind.preset";
 *   export default {
 *     presets: [jiffiPreset],
 *     content: ["./app/**\/*.{ts,tsx}"],
 *   };
 *
 * Compatible with Tailwind CSS v3. For v4, mirror these values into your
 * @theme block in CSS.
 */

import type { Config } from "tailwindcss";

const preset: Partial<Config> = {
  theme: {
    extend: {
      colors: {
        jiffi: {
          navy:      "#0F063C",
          blue:      "#599CFF",
          yellow:    "#FFF58A",
          "off-white": "#F4F4F4",
          white:     "#FFFFFF",
          coal:      "#171717",
          "blue-1":  "#82B5FF",
          "blue-2":  "#ACCDFF",
          "blue-3":  "#D5E6FF",
          "yellow-1":"#FFF8A7",
          "yellow-2":"#FFFAC4",
          "yellow-3":"#FFFDE2",
          peppermint:"#9EF2BC",
          lavender:  "#D3C2FF",
        },
      },

      fontFamily: {
        serif: ["Simula", "Georgia", "Times New Roman", "serif"],
        sans:  ["Satoshi", "Plus Jakarta Sans", "Arial", "sans-serif"],
      },

      fontSize: {
        display: ["4rem",    { lineHeight: "1.1",    letterSpacing: "-0.01em" }],
        h1:      ["3rem",    { lineHeight: "1.2",    letterSpacing: "-0.01em" }],
        h2:      ["2.25rem", { lineHeight: "1.2",    letterSpacing: "-0.01em" }],
        h3:      ["1.75rem", { lineHeight: "1.2",    letterSpacing: "-0.01em" }],
        h4:      ["1.375rem",{ lineHeight: "1.3",    letterSpacing: "-0.01em" }],
        lead:    ["1.25rem", { lineHeight: "1.4",    letterSpacing: "-0.01em" }],
        body:    ["1rem",    { lineHeight: "1.3125", letterSpacing: "-0.01em" }],
      },

      letterSpacing: {
        jiffi: "-0.01em",
      },

      borderRadius: {
        "jiffi-sm":   "0.375rem",
        "jiffi-md":   "0.75rem",
        "jiffi-lg":   "1.25rem",
        "jiffi-xl":   "2rem",
        "jiffi-pill": "9999px",
      },

      boxShadow: {
        "jiffi-card":     "0 2px 6px rgba(0, 0, 0, 0.10)",
        "jiffi-elevated": "0 8px 24px rgba(15, 6, 60, 0.12)",
      },

      spacing: {
        "jiffi-1":  "0.25rem",
        "jiffi-2":  "0.5rem",
        "jiffi-3":  "0.75rem",
        "jiffi-4":  "1rem",
        "jiffi-5":  "1.5rem",
        "jiffi-6":  "2rem",
        "jiffi-7":  "3rem",
        "jiffi-8":  "4rem",
        "jiffi-9":  "6rem",
        "jiffi-10": "8rem",
      },
    },
  },
};

export default preset;
