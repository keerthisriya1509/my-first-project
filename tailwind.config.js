/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#020617',      // Deep Space Black
          glass: '#0f172a',   // Panel Background
          primary: '#06b6d4', // Neon Cyan
          accent: '#8b5cf6',  // Neon Purple
          success: '#10b981', // Neon Green
        }
      },
      fontFamily: {
        mono: ['Courier New', 'monospace'], // For that "Terminal" look
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)",
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
