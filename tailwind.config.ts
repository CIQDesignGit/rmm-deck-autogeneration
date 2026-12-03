import type { Config } from "tailwindcss";

/**
 * Extends Tailwind's default theme with CommerceIQ tokens.
 * `@ciq-dev/ciq-design-system` does not publish a Tailwind preset.
 * Precompiled styles are imported in `src/app/layout.tsx`.
 * These values match the token quick reference in `instructions.md`
 * and live here so screens don't hardcode them.
 */
const config: Config = {
  theme: {
    extend: {
      colors: {
        // Prototype primary is blue (Reports / Auto Deck), not CIQ purple.
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
        },
        success: {
          50: "#ecfdf3",
          100: "#dcfae6",
          200: "#abefc6",
          300: "#75e0a7",
          600: "#079455",
        },
        slate: {
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          900: "#0f172a",
        },
        ink: {
          primary: "#020617",
          secondary: "#334155",
          tertiary: "#64748b",
        },
        danger: {
          600: "#dc2626",
        },
        sidebar: {
          DEFAULT: "#0b1220",
          elevated: "#111827",
          muted: "#1f2937",
          border: "#1e293b",
          fg: "#e2e8f0",
          "fg-muted": "#94a3b8",
        },
        chart: {
          purple: "#7c3aed",
          teal: "#14b8a6",
          magenta: "#db2777",
          cyan: "#06b6d4",
          orange: "#f97316",
          blue: "#3b82f6",
        },
      },
      spacing: {
        1: "4px",
        1.5: "6px",
        2: "8px",
        3: "12px",
        4: "16px",
        6: "24px",
        11: "44px",
        sidebar: "248px",
      },
      borderRadius: {
        md: "6px",
        lg: "8px",
        xl: "14px",
        "2xl": "16px",
      },
      boxShadow: {
        xs: "0px 4px 8px -1px #0000000d",
        sm: "0px 4px 8px -1px #0000001a, 0px 1px 2px -2px #0000001a",
      },
    },
  },
};

export default config;
