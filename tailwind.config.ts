import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        resort: {
          navy: '#10233f',
          blue: '#1769aa',
          aqua: '#18b6b6',
          gold: '#ffd166',
          sand: '#fff4df',
          coral: '#f25f5c'
        }
      },
      boxShadow: {
        soft: '0 24px 80px rgba(16, 35, 63, 0.16)'
      }
    }
  },
  plugins: []
};

export default config;
