import type { Config } from 'tailwindcss'

const body = ['Consolas', '"Cascadia Mono"', '"Liberation Mono"', 'Menlo', '"DejaVu Sans Mono"', 'monospace']

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: { ivory: '#f3ecd8', charcoal: '#171717', sage: '#AABA99' },
      fontFamily: { display: body, body, mono: body, sans: body },
    },
  },
  plugins: [],
}
export default config
