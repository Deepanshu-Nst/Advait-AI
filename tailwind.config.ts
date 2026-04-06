import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#f5f5f5',
        card: '#1a1a1a',
        'card-foreground': '#f5f5f5',
        popover: '#1a1a1a',
        'popover-foreground': '#f5f5f5',
        primary: '#f5f5f5',
        'primary-foreground': '#0a0a0a',
        secondary: '#2a2a2a',
        'secondary-foreground': '#f5f5f5',
        muted: '#3a3a3a',
        'muted-foreground': '#999999',
        accent: '#6366f1',
        'accent-foreground': '#ffffff',
        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',
        border: '#2a2a2a',
        input: '#1a1a1a',
        ring: '#6366f1',
        chart: {
          '1': '#6366f1',
          '2': '#8b5cf6',
          '3': '#ec4899',
          '4': '#f59e0b',
          '5': '#10b981',
        },
        sidebar: {
          DEFAULT: '#0a0a0a',
          foreground: '#f5f5f5',
          primary: '#6366f1',
          'primary-foreground': '#ffffff',
          accent: '#2a2a2a',
          'accent-foreground': '#f5f5f5',
          border: '#2a2a2a',
          ring: '#6366f1',
        },
      },
      borderRadius: {
        lg: 'calc(var(--radius))',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
