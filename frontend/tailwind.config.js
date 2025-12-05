/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: '#C6F366',
        },
        dark: {
          deep: '#050605',
          surface: '#0E120E',
          surface2: '#121612',
        },
        neutral: {
          light: '#D9D9D9',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '20px',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(198, 243, 102, 0.3)',
        'neon-sm': '0 0 10px rgba(198, 243, 102, 0.2)',
      }
    },
  },
  plugins: [],
}

