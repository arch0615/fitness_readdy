/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-coral": "#E66B5C",
        "brand-amber": "#E0A35E",
        "brand-plum": "#2A1F33",
        "brand-electric": "#5A8FFF",
        "brand-teal": "#4A8B8B",
        background: "#FAF8F5",
        foreground: "#1A1A1A",
        "muted-foreground": "#8B8680",
        card: "#FFFFFF",
        border: "#E8E4DF",
        accent: "#F5F0EB",
        destructive: "#DC2626",
      },
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        display: ["Geist", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
      },
      animation: {
        "gradient-drift": "gradientDrift 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        gradientDrift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
}