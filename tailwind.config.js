/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(220 80% 50%)",
        accent: "hsl(160 80% 50%)",
        surface: "hsl(220 20% 100%)",
        bg: "hsl(220 20% 95%)",
        textPrimary: "hsl(210 30% 15%)",
        textSecondary: "hsl(210 20% 40%)",
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "4px",
      },
      spacing: {
        sm: "8px",
        md: "16px",
        lg: "24px",
      },
      boxShadow: {
        card: "0 4px 12px hsla(220 20% 10% / 0.08)",
      },
    },
  },
  plugins: [],
}