/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1a1a1a',
          light: '#2a2a2a',
          dark: '#000000',
        },
        accent: {
          DEFAULT: '#3b82f6', // Initial accent, can be tweaked
          hover: '#2563eb',
        },
        surface: {
          DEFAULT: '#ffffff',
          dim: '#f8f9fa',
        },
      },
    },
  },
  plugins: [],
}
