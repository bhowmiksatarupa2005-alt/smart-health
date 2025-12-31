module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./components//*.{html,js}",
    "./src//*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Healthcare Trust Spectrum
        primary: {
          DEFAULT: "#2B5A87", // blue-800
          50: "#E8EEF4",
          100: "#C5D5E4",
          200: "#9EBAD3",
          300: "#779FC2",
          400: "#5A8AB5",
          500: "#3D75A8",
          600: "#2B5A87",
          700: "#234A6F",
          800: "#1B3A57",
          900: "#132A3F",
        },
        // Secondary Colors - Calming Professionalism
        secondary: {
          DEFAULT: "#4A90A4", // cyan-600
          50: "#E9F4F7",
          100: "#C8E3EA",
          200: "#A3D1DD",
          300: "#7EBFD0",
          400: "#64B0C6",
          500: "#4A90A4",
          600: "#3D7A8D",
          700: "#316376",
          800: "#254D5F",
          900: "#193748",
        },
        // Accent Colors - Urgent Priority
        accent: {
          DEFAULT: "#E8744A", // orange-500
          50: "#FDF3EF",
          100: "#FAE0D6",
          200: "#F6CBBA",
          300: "#F2B69E",
          400: "#EE9D74",
          500: "#E8744A",
          600: "#D5603A",
          700: "#B84D2B",
          800: "#9A3B1F",
          900: "#7C2A14",
        },
        // Background Colors
        background: "#FAFBFC", // gray-50
        surface: "#F4F6F8", // gray-100
        // Text Colors
        text: {
          primary: "#1A2B3D", // slate-900
          secondary: "#5A6B7D", // slate-600
        },
        // Semantic Colors
        success: {
          DEFAULT: "#2D7D32", // green-700
          50: "#E8F5E9",
          100: "#C8E6C9",
          200: "#A5D6A7",
          300: "#81C784",
          400: "#66BB6A",
          500: "#4CAF50",
          600: "#43A047",
          700: "#2D7D32",
          800: "#1B5E20",
          900: "#0D4715",
        },
        warning: {
          DEFAULT: "#F57C00", // orange-700
          50: "#FFF3E0",
          100: "#FFE0B2",
          200: "#FFCC80",
          300: "#FFB74D",
          400: "#FFA726",
          500: "#FF9800",
          600: "#FB8C00",
          700: "#F57C00",
          800: "#EF6C00",
          900: "#E65100",
        },
        error: {
          DEFAULT: "#C62828", // red-700
          50: "#FFEBEE",
          100: "#FFCDD2",
          200: "#EF9A9A",
          300: "#E57373",
          400: "#EF5350",
          500: "#F44336",
          600: "#E53935",
          700: "#C62828",
          800: "#B71C1C",
          900: "#8B0000",
        },
      },
      fontFamily: {
        headline: ['Inter', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
        cta: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(43, 90, 135, 0.08)',
        modal: '0 8px 32px rgba(43, 90, 135, 0.12)',
        hover: '0 6px 24px rgba(43, 90, 135, 0.10)',
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
      },
      transitionDuration: {
        'base': '300ms',
      },
      transitionTimingFunction: {
        'base': 'ease-out',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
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
  plugins: [],
}