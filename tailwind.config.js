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
        void: '#0A0A0A',
        'void-deep': '#050505',
        'void-surface': '#111111',
        'void-elevated': '#1A1A1A',
        'void-border': '#222222',
        'near-black': '#0A0A0A',
        ivory: '#F1EEE7',
        'ivory-muted': '#B8B3A8',
        'ivory-faint': '#6B6760',
        copper: {
          DEFAULT: '#C87941',
          light: '#D4915E',
          dark: '#A5633A',
          glow: 'rgba(200, 121, 65, 0.15)',
        },
        silver: '#8A8A8A',
        'muted-silver': '#8A8A8A',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
