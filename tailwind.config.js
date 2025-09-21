/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        // Maatworks Brand Colors
        'royalBlue': '#4169E1',
        'navy': '#1E2A78',
        'accentGlow': '#6CA6FF',
        'midnight': '#0A0F2C',
        // Legacy support
        'royal-blue': '#4169E1',
        'dark-navy': '#1E2A78',
        'accent-glow': '#6CA6FF',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(108,166,255,0.6)',
        'softGlow': '0 0 40px rgba(65,105,225,0.4)',
        'card': '0 8px 24px rgba(0,0,0,0.12)',
        'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 30px rgba(65, 105, 225, 0.2)',
        'hero': '0 0 60px rgba(65, 105, 225, 0.3)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      backgroundImage: {
        'meshBlue': 'linear-gradient(135deg, #4169E1 0%, #1E2A78 50%, #6CA6FF 100%)',
        'meshBlueReverse': 'linear-gradient(315deg, #4169E1 0%, #1E2A78 50%, #6CA6FF 100%)',
        'heroGradient': 'linear-gradient(135deg, #4169E1 0%, #1E2A78 50%, #6CA6FF 100%)',
        'cardGradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'glass': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
        'fadeInUp': 'fadeInUp 0.6s ease-out',
        'fadeInDown': 'fadeInDown 0.6s ease-out',
        'scaleIn': 'scaleIn 0.4s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(108,166,255,0.4)' },
          '100%': { boxShadow: '0 0 40px rgba(108,166,255,0.8)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
