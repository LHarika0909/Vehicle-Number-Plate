import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          DEFAULT: '#0EA5E9',
          dark: '#0284C7',
          light: '#BAE6FD',
        },
        retro: '#16A34A',
        milestone: '#D97706',
        crimson: '#DC2626',
      },
      fontFamily: {
        rounded: ['Inter', 'ui-rounded', 'SF Pro Rounded', '-apple-system', 'system-ui', 'sans-serif'],
        plate: ['Fira Code', 'SF Mono', 'Monaco', 'Consolas', 'monospace'],
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 12px rgba(14,165,233,0.2)' },
          '50%': { boxShadow: '0 0 32px rgba(14,165,233,0.5)' },
        },
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
