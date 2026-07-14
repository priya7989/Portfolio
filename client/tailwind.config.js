/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bgPrimary: '#050816',
        bgSecondary: '#0B1120',
        bgTertiary: '#111827',
        accentViolet: '#7C3AED',
        accentCyan: '#06B6D4',
        accentGlow: 'rgba(124, 58, 237, 0.4)',
        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        textMuted: '#475569',
        glassBg: 'rgba(255,255,255,0.04)',
        glassBorder: 'rgba(255,255,255,0.08)',
        // Preserve naming aliases
        violetAccent: '#7C3AED',
        cyanAccent: '#06B6D4',
      },
      fontFamily: {
        clash: ['Clash Display', 'sans-serif'],
        satoshi: ['Satoshi', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Satoshi', 'sans-serif'],
      },
      boxShadow: {
        'glow-violet': '0 0 20px rgba(124, 58, 237, 0.15)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.15)',
        'glow-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37), 0 0 15px rgba(124, 58, 237, 0.15)',
        'glow-card-hover': '0 8px 32px 0 rgba(0, 0, 0, 0.5), 0 0 25px rgba(6, 182, 212, 0.25)',
      }
    },
  },
  plugins: [],
}
