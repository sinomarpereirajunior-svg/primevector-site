import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0A0D14',
        silver: '#C9CCD1',
        cyanpv: '#00C7E6',
        titanium: '#F4F5F7',
        gblue: '#1E2A38',
      },
      boxShadow: {
        'brand': '0 10px 30px rgba(0, 199, 230, 0.25)'
      }
    },
  },
  plugins: [],
}
export default config
