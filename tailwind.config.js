/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        astra: {
          navy: '#101827',
          navyLight: '#162235',
          card: '#1D293B',
          cyan: '#43C7D9',
          teal: '#20B99A',
          red: '#E84B4B',
          amber: '#F2B84B',
          text: '#F8FAFC',
          muted: '#94A3B8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        glowCyan: '0 0 24px rgba(67, 199, 217, 0.18)',
        glowTeal: '0 0 24px rgba(32, 185, 154, 0.18)',
        glowRed: '0 0 24px rgba(232, 75, 75, 0.22)'
      }
    }
  },
  plugins: []
};
