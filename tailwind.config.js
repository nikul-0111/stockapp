/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // "Ledger + delivery ticket" palette - deep ledger-blue for structure/trust,
        // vermilion reserved only for urgency (the delivery slot picker / express CTA).
        paper: "#F7F8F5",
        ink: "#1B2430",
        ledger: {
          50: "#EEF2F7",
          100: "#D7E1ED",
          400: "#3F6090",
          600: "#1F3A5F",
          700: "#162B47",
        },
        accent: {
          DEFAULT: "#E8623D",
          50: "#FDEEE8",
          600: "#C94F2E",
        },
        success: "#2F855A",
        warning: "#C98A1B",
        line: "#E1E4DC",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
      },
      boxShadow: {
        flat: "0 1px 0 0 #E1E4DC",
        card: "0 1px 2px 0 rgba(27, 36, 48, 0.06)",
      },
    },
  },
  plugins: [],
};
