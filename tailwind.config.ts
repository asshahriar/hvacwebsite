import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-mona-sans)", "sans-serif"],
        condensed: ["var(--font-mona-sans)", "sans-serif"],
        body: ["var(--font-mona-sans)", "sans-serif"],
      },
      colors: {
        navy: {
          DEFAULT: "#0F172A",
          mid: "#1E293B",
          light: "#334155",
        },
        brand: {
          orange: "#F97316",
          "orange-dark": "#EA580C",
          "orange-light": "#FED7AA",
          blue: "#3B82F6",
          "blue-dark": "#1D4ED8",
          "blue-light": "#DBEAFE",
        },
      },
      animation: {
        "hero-zoom": "heroZoom 10s ease-out forwards",
        "fade-slide-down": "fadeSlideDown 0.6s 0.2s both",
        "fade-slide-up-1": "fadeSlideUp 0.7s 0.35s both",
        "fade-slide-up-2": "fadeSlideUp 0.7s 0.5s both",
        "fade-slide-up-3": "fadeSlideUp 0.7s 0.65s both",
        "fade-slide-up-4": "fadeSlideUp 0.7s 0.8s both",
      },
      keyframes: {
        heroZoom: {
          from: { transform: "scale(1.08)" },
          to: { transform: "scale(1.0)" },
        },
        fadeSlideDown: {
          from: { opacity: "0", transform: "translateY(-12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeSlideUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
