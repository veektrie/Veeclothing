/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  mode: "jit",
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        playfair: ["Playfair Display", "serif"],
        cormorant: ["Cormorant Garamond", "serif"],
      },
      colors: {
        "navy":       "#1A5276",
        "navy-mid":   "#2980B9",
        "sky":        "#85C1E9",
        "gold":       "#1A5276",
        "gold-light": "#2980B9",
        "cream":      "#FAF8F5",
        "charcoal":   "#1C1C1E",
        "stone":      "#6B6B6B",
        "off-white":  "#f8f8f8",
        "black-100":  "#2B2C35",
        "primary-blue": {
          DEFAULT: "#2B59FF",
          100: "#F5F8FF",
        },
        grey: "#747A88",
        // Redesign tokens (Tranche 1, mirrors lib/design-tokens.ts).
        // Namespaced so no live page changes. Note the legacy "gold"
        // above still points at navy; redesign work uses vee-gold.
        "vee-navy": "#1A5276",
        "vee-navy-deep": "#0F3A56",
        "vee-charcoal": "#1C1C1E",
        "vee-gold": "#D4AF37",
        "vee-gold-deep": "#B08A1E",
        "vee-slate-900": "#17202C",
        "vee-slate-700": "#434C58",
        "vee-slate-600": "#55606E",
        "vee-slate-500": "#7D8896",
        "vee-line": "#C9D3DB",
        "vee-line-soft": "#D5DDE4",
        "vee-wash": "#E9EEF2",
        "vee-wash-soft": "#F1F5F8",
        "vee-cream": "#FAF8F5",
        "vee-danger": "#A3261B",
      },
      borderRadius: {
        vee: "6px",
      },
      backgroundImage: {
        'pattern':  "url('/pattern.png')",
        'hero-bg':  "url('/hero-bg.png')",
      },
      animation: {
        'fade-up':    'fadeUp 0.8s ease forwards',
        'fade-in':    'fadeIn 1s ease forwards',
        'slide-left': 'slideLeft 0.7s ease forwards',
        'shimmer':    'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%':   { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
};