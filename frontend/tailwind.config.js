/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'brand-pink': '#FDF2F8',    // Soft background pink
        'brand-accent': '#ED64A6',  // Vibrant primary pink
        'brand-dark': '#1A202C',    // Text color
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    }
  },
  plugins: [],
}