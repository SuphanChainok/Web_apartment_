import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pbru: {
          50: '#effaf4',
          100: '#d8f0e0',
          200: '#a9dec1',
          300: '#78c59f',
          400: '#4fae86',
          500: '#2d8a62',
          600: '#246b4e',
          700: '#1f5a41',
          800: '#184836',
          900: '#153f2f',
        },
      },
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(79, 174, 134, 0.18), transparent 40%), linear-gradient(180deg, #effaf4 0%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
