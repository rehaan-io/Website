/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        clinic: {
          dark: '#031E1A',      // Deep forest emerald (base dark)
          primary: '#08483F',   // Deep emerald teal (primary)
          light: '#0D6E61',     // Soft emerald (secondary)
          mint: '#EBF4F2',      // Very light mint for backgrounds
          gold: '#C9A043',      // Premium Champagne Gold (accent)
          goldLight: '#E8C879', // Lighter gold
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(3, 30, 26, 0.08)',
        glassStrong: '0 8px 32px 0 rgba(3, 30, 26, 0.15)',
        goldGlow: '0 0 15px rgba(201, 160, 67, 0.3)',
      },
      backdropFilter: {
        glass: 'blur(12px)',
      }
    },
  },
  plugins: [],
}
