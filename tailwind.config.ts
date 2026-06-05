import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      colors: {
        void: "oklch(7% 0.012 28)",
        soot: "oklch(13% 0.018 28)",
        ash: "oklch(83% 0.018 60)",
        bone: "oklch(91% 0.025 74)",
        blood: "oklch(49% 0.19 28)",
        ember: "oklch(69% 0.15 58)",
        phosphor: "oklch(78% 0.18 145)",
        bruise: "oklch(28% 0.09 332)"
      },
      boxShadow: {
        bevel: "inset 0 1px 0 oklch(100% 0 0 / 0.12), 0 24px 80px oklch(0% 0 0 / 0.38)",
        signal: "0 0 32px oklch(49% 0.19 28 / 0.35)"
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        fog: {
          "0%, 100%": { transform: "translate3d(-2%, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(2%, -1%, 0) scale(1.04)" }
        },
        pulseRing: {
          "0%": { transform: "scale(0.88)", opacity: "0.72" },
          "70%, 100%": { transform: "scale(1.28)", opacity: "0" }
        }
      },
      animation: {
        scan: "scan 7s linear infinite",
        fog: "fog 16s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        "pulse-ring": "pulseRing 1.8s cubic-bezier(0.16, 1, 0.3, 1) infinite"
      }
    }
  },
  plugins: []
};

export default config;
