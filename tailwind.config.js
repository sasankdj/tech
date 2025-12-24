/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // A nice tech blue
        secondary: '#1e293b', // Dark slate
        accent: '#f59e0b', // Amber/Orange pop
      }
    },
  },
  plugins: [],
}