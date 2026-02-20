/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#10b981'
      },
      borderRadius: {
        DEFAULT: '0.625rem'
      }
    }
  },
  plugins: []
}
