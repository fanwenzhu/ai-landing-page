import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e94560',
        dark: '#1a1a2e',
        darkBlue: '#16213e',
        accent: '#667eea',
        accentAlt: '#764ba2',
      },
    },
  },
  plugins: [],
}
export default config
