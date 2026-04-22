import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
        lato: ['var(--font-lato)', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FDF6F0',
          100: '#FAF0E6',
        },
        wedding: {
          rose: '#F9A8D4',
          'rose-mid': '#EC4899',
          'rose-dark': '#BE185D',
          gold: '#FBBF24',
          'gold-dark': '#F59E0B',
        },
      },
      backgroundImage: {
        'rose-gradient': 'linear-gradient(135deg, #F9A8D4 0%, #EC4899 50%, #BE185D 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
        'cream-gradient': 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)',
      },
      boxShadow: {
        rose: '0 8px 32px rgba(236, 72, 153, 0.25)',
        gold: '0 8px 32px rgba(251, 191, 36, 0.25)',
        card: '0 4px 40px rgba(190, 24, 93, 0.08)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
