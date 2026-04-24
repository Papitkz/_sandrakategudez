/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        
        // ==========================================
        // PINK & BLACK - SHARP LUXURY PALETTE
        // ==========================================
        
        // Hot Pink Accents - Vibrant & Bold
        'hotpink': {
          50: '#fff0f3',
          100: '#ffe4e9',
          200: '#ffced7',
          300: '#ffa5b8',
          400: '#ff6b8a',
          500: '#ff2d55',      // Primary hot pink
          600: '#ed1c5f',
          700: '#c51153',
          800: '#a31148',
          900: '#8a1143',
        },
        
        // Neon Pink - Electric
        'neon': {
          DEFAULT: '#ff0080',
          dark: '#cc0066',
          light: '#ff4da6',
        },
        
        // Deep Black - Absolute Dark
        'void': {
          DEFAULT: '#000000',
          soft: '#0a0a0a',
          mid: '#111111',
          light: '#1a1a1a',
        },
        
        // Existing compatibility (mapped to new palette)
        forest: {
          dark: "#000000",     // Pure black
          mid: "#0a0a0a",      // Soft black
          light: "#111111",    // Charcoal
        },
        offwhite: "#ffffff",
        softblack: "#000000",
        
        // System colors - Sharp & Zero Radius
        primary: {
          DEFAULT: "#ff2d55",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#0a0a0a",
          foreground: "#ffffff",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "#111111",
          foreground: "#a1a1aa",
        },
        accent: {
          DEFAULT: "#ff0080",
          foreground: "#ffffff",
        },
        popover: {
          DEFAULT: "#000000",
          foreground: "#ffffff",
        },
        card: {
          DEFAULT: "#0a0a0a",
          foreground: "#ffffff",
        },
        sidebar: {
          DEFAULT: "#000000",
          foreground: "#ffffff",
          primary: "#ff2d55",
          "primary-foreground": "#ffffff",
          accent: "#111111",
          "accent-foreground": "#ffffff",
          border: "#222222",
          ring: "#ff2d55",
        },
      },
      
      // ==========================================
      // ZERO RADIUS - SHARP EDGES ONLY
      // ==========================================
      
      borderRadius: {
        xl: "0px",
        lg: "0px",
        md: "0px",
        sm: "0px",
        xs: "0px",
        '2xl': '0px',
        '3xl': '0px',
        '4xl': '0px',
        DEFAULT: '0px',
      },
      
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'pink': '0 0 40px rgba(255, 45, 85, 0.4)',
        'pink-lg': '0 0 60px rgba(255, 45, 85, 0.6)',
        'neon': '0 0 20px rgba(255, 0, 128, 0.5), 0 0 40px rgba(255, 0, 128, 0.3)',
        'sharp': '8px 8px 0px 0px #ff2d55',  // Hard offset shadow
        'sharp-white': '4px 4px 0px 0px #ffffff',
      },
      
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "glitch": {
          "0%, 100%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
        },
        "pulse-pink": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 45, 85, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 45, 85, 0.8)" },
        },
        "scanline": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "fade-in-up": "fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-in": "slide-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "glitch": "glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite",
        "pulse-pink": "pulse-pink 2s ease-in-out infinite",
        "scanline": "scanline 8s linear infinite",
      },
      
      backgroundImage: {
        'pink-gradient': 'linear-gradient(135deg, #ff2d55 0%, #ff0080 50%, #ff2d55 100%)',
        'black-gradient': 'linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #111111 100%)',
        'grid': 'linear-gradient(rgba(255, 45, 85, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 45, 85, 0.03) 1px, transparent 1px)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}