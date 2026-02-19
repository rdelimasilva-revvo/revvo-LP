import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        revvo: {
          // Brand palette (Brandbook Revvo)
          blue: '#162D60',        // Revvo Blue — cor primária
          softblue: '#1D518C',    // Soft Blue 100
          green: '#21DDAE',       // Revvo Green — uso pontual (sucesso, destaques mínimos)
          accent: '#4A90D9',      // Light Blue — accent principal (substituiu o verde)

          // Backgrounds — baseados em Revvo Blue como fundo dominante
          dark: '#162D60',        // Fundo principal = Revvo Blue (Tom 100)
          navy: '#122550',        // Variação sutil para seções alternadas
          deep: '#0E1B3D',        // Complemento escuro (Dark Blue)
          card: '#1C3570',        // Cards: levemente mais claro que o fundo
          border: '#2A4A85',      // Bordas visíveis contra Revvo Blue

          // Text
          'text-primary': '#FFFFFF',
          'text-secondary': '#A0B8D8',
          'text-muted': '#8DA4C4',
        },
      },
      fontFamily: {
        sans: ['Onest', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Onest', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(74, 144, 217, 0.18), transparent)',
        'card-glow': 'radial-gradient(ellipse at center, rgba(74, 144, 217, 0.10), transparent 70%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
