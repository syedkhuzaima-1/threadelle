import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Threadelle Brand Palette
        threadelle: {
          // Primary: Terracotta / Warm Clay / Salmon
          terracotta: {
            50: '#FDF3F1',
            100: '#F9E0DB',
            200: '#F1C0B4',
            300: '#E79B8A',
            400: '#E08A7A', // Primary brand color
            500: '#D87566',
            600: '#CF5F52',
            700: '#C04A42',
            800: '#A83E3A',
            900: '#8F3633',
          },
          // Backgrounds: Muted mauve-clay, warm peach, soft cream
          background: {
            cream: '#FDFBF7',
            'warm-peach': '#FEF7F2',
            'muted-mauve': '#F5F0F3',
            'clay-wash': '#F2ECE8',
            'deep-cream': '#FAF6F1',
          },
          // Accents
          accent: {
            burgundy: {
              50: '#FDF0F0',
              100: '#F8E0E0',
              200: '#F0C0C0',
              300: '#E69999',
              400: '#D96D6D',
              500: '#C94A4A',
              600: '#B03838',
              700: '#902D2D',
              800: '#762626',
              900: '#612020',
            },
            mustard: {
              50: '#FEFBF0',
              100: '#FDF5E0',
              200: '#FAE8BF',
              300: '#F6D88F',
              400: '#F2C660',
              500: '#EEB33B', // Primary mustard
              600: '#D69B2D',
              700: '#B07E24',
              800: '#8F6520',
              900: '#73511C',
            },
            'forest-green': {
              50: '#F0F5F0',
              100: '#DDEBDD',
              200: '#BAD4BA',
              300: '#91BB91',
              400: '#6A9E6A',
              500: '#4E854E',
              600: '#3D6B3D',
              700: '#315431',
              800: '#294429',
              900: '#233823',
            },
            cream: {
              50: '#FEFEFE',
              100: '#FDFDF8',
              200: '#F9F9EB',
              300: '#F3F3D1',
              400: '#ECECB0',
              500: '#E4E48C',
              600: '#CBCB70',
              700: '#A8A858',
              800: '#878748',
              900: '#6D6D3A',
            },
          },
          // Text colors
          text: {
            'warm-brown': '#4A3A3A',
            'dark-brown': '#3D2E2E',
            'off-white': '#FAF8F6',
            'muted': '#8B7A7A',
          },
        },
        // Semantic aliases for easier usage
        primary: {
          DEFAULT: '#E08A7A',
          light: '#E79B8A',
          dark: '#CF5F52',
          foreground: '#FAF8F6',
        },
        secondary: {
          DEFAULT: '#4A3A3A',
          light: '#8B7A7A',
          dark: '#3D2E2E',
        },
        background: {
          DEFAULT: '#FDFBF7',
          secondary: '#FEF7F2',
          tertiary: '#F5F0F3',
        },
        accent: {
          burgundy: '#B03838',
          mustard: '#EEB33B',
          'forest-green': '#3D6B3D',
          cream: '#E4E48C',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          elevated: '#FAF8F6',
        },
      },
      fontFamily: {
        // Editorial serif for headings
        heading: ['Playfair Display', 'Georgia', 'serif'],
        // Clean sans-serif for body
        body: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        // Monospace for code
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        // Fluid typography scale
        'display-xl': ['clamp(3.5rem, 8vw, 6rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.25', letterSpacing: '-0.005em' }],
        'heading-xl': ['clamp(1.75rem, 3.5vw, 2.5rem)', { lineHeight: '1.3' }],
        'heading-lg': ['clamp(1.5rem, 3vw, 2rem)', { lineHeight: '1.35' }],
        'heading-md': ['clamp(1.25rem, 2.5vw, 1.5rem)', { lineHeight: '1.4' }],
        'heading-sm': ['clamp(1.125rem, 2vw, 1.25rem)', { lineHeight: '1.45' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
      },
      spacing: {
        // Consistent spacing scale
        '0': '0',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '7': '1.75rem',
        '8': '2rem',
        '9': '2.25rem',
        '10': '2.5rem',
        '11': '2.75rem',
        '12': '3rem',
        '14': '3.5rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '28': '7rem',
        '32': '8rem',
        '36': '9rem',
        '40': '10rem',
        '44': '11rem',
        '48': '12rem',
        '52': '13rem',
        '56': '14rem',
        '60': '15rem',
        '64': '16rem',
        '72': '18rem',
        '80': '20rem',
        '96': '24rem',
      },
      borderRadius: {
        // Intentional radius scale
        'none': '0',
        'sm': '0.25rem',
        'DEFAULT': '0.5rem',
        'md': '0.75rem',
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '3rem',
        'full': '9999px',
        // Crochet-inspired scalloped
        'scallop-sm': '0.5rem / 1rem',
        'scallop': '1rem / 2rem',
        'scallop-lg': '1.5rem / 3rem',
        'circle': '50%',
      },
      boxShadow: {
        // Soft, tactile shadows
        'threadelle-sm': '0 1px 3px 0 rgb(74 58 58 / 0.08), 0 1px 2px -1px rgb(74 58 58 / 0.06)',
        'threadelle': '0 4px 6px -1px rgb(74 58 58 / 0.08), 0 2px 4px -2px rgb(74 58 58 / 0.06)',
        'threadelle-md': '0 10px 15px -3px rgb(74 58 58 / 0.08), 0 4px 6px -4px rgb(74 58 58 / 0.06)',
        'threadelle-lg': '0 20px 25px -5px rgb(74 58 58 / 0.08), 0 8px 10px -6px rgb(74 58 58 / 0.06)',
        'threadelle-xl': '0 25px 50px -12px rgb(74 58 58 / 0.12)',
        'inner-threadelle': 'inset 0 2px 4px 0 rgb(74 58 58 / 0.05)',
        'float': '0 20px 40px -15px rgb(224 138 122 / 0.25)',
        'float-lg': '0 30px 60px -20px rgb(224 138 122 / 0.3)',
      },
      transitionDuration: {
        '0': '0ms',
        '75': '75ms',
        '100': '100ms',
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '500': '500ms',
        '700': '700ms',
        '1000': '1000ms',
      },
      transitionTimingFunction: {
        'threadelle': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-gentle': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'float': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      animation: {
        'fade-in': 'fadeIn 500ms ease-out forwards',
        'fade-in-up': 'fadeInUp 600ms ease-out forwards',
        'fade-in-down': 'fadeInDown 600ms ease-out forwards',
        'slide-up': 'slideUp 500ms ease-out forwards',
        'slide-down': 'slideDown 500ms ease-out forwards',
        'scale-in': 'scaleIn 300ms ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-gentle': 'pulseGentle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1deg)' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'threadelle-hero': 'linear-gradient(135deg, #FDFBF7 0%, #FEF7F2 50%, #F5F0F3 100%)',
        'threadelle-card': 'linear-gradient(145deg, #FFFFFF 0%, #FAF8F6 100%)',
        'threadelle-accent': 'linear-gradient(135deg, #E08A7A 0%, #D87566 100%)',
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
      },
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
      },
      zIndex: {
        'dropdown': '100',
        'sticky': '200',
        'fixed': '300',
        'modal-backdrop': '400',
        'modal': '500',
        'popover': '600',
        'tooltip': '700',
        'toast': '800',
      },
    },
  },
  plugins: [],
};

export default config;