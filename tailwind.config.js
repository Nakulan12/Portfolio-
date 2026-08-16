/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          bg: '#111210',
          secondary: '#181916',
          surface: '#20211E',
          border: '#343530',
          'border-strong': '#484A42',
        },
        text: {
          main: '#F3F1EA',
          muted: '#A8A79F',
          faint: '#6E6D66',
        },
        copper: {
          DEFAULT: '#B66A4A',
          hover: '#9E593C',
          light: 'rgba(182, 106, 74, 0.12)',
        },
        sand: {
          DEFAULT: '#C8B89E',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
      maxWidth: {
        'site': '1280px',
      }
    },
  },
  plugins: [],
};
