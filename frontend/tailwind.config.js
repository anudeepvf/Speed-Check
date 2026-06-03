/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: "#0B0F19",
          cardDark: "rgba(17, 24, 39, 0.7)",
          cardLight: "rgba(255, 255, 255, 0.7)",
          download: "#10B981", // Emerald-500
          upload: "#3B82F6", // Blue-500
          ping: "#F59E0B", // Amber-500
          jitter: "#EC4899", // Pink-500
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
}
