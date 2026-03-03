import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0D9488',
        secondary: '#64748B',
      },
      borderRadius: {
        custom: '4px|8px|12px|16px|20px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
export default config
