import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Material Dashboard Pro Colors
        sidebar: {
          DEFAULT: "#1a1f37",
          foreground: "#a0aec0",
          accent: "#ffffff",
          hover: "#252b42",
          active: "#0d9488",
        },
        // Primary - Teal
        primary: {
          DEFAULT: "#0d9488",
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
          foreground: "#ffffff",
        },
        // Secondary
        secondary: {
          DEFAULT: "#64748b",
          foreground: "#ffffff",
        },
        // Success
        success: {
          DEFAULT: "#22c55e",
          50: "#f0fdf4",
          100: "#dcfce7",
          500: "#22c55e",
          600: "#16a34a",
          foreground: "#ffffff",
        },
        // Warning
        warning: {
          DEFAULT: "#f59e0b",
          50: "#fffbeb",
          100: "#fef3c7",
          500: "#f59e0b",
          600: "#d97706",
          foreground: "#ffffff",
        },
        // Error/Danger
        danger: {
          DEFAULT: "#ef4444",
          50: "#fef2f2",
          100: "#fee2e2",
          500: "#ef4444",
          600: "#dc2626",
          foreground: "#ffffff",
        },
        // Info
        info: {
          DEFAULT: "#3b82f6",
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          foreground: "#ffffff",
        },
        // Grays
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        // Background
        background: "#f8f9fa",
        foreground: "#1a1f37",
        // Card
        card: {
          DEFAULT: "#ffffff",
          foreground: "#1a1f37",
        },
        // Muted
        muted: {
          DEFAULT: "#f1f5f9",
          foreground: "#64748b",
        },
        // Border
        border: "#e2e8f0",
        input: "#e2e8f0",
        ring: "#0d9488",
        // Destructive
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        // Accent
        accent: {
          DEFAULT: "#f1f5f9",
          foreground: "#1a1f37",
        },
        // Popover
        popover: {
          DEFAULT: "#ffffff",
          foreground: "#1a1f37",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "sans-serif",
        ],
        display: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "monospace",
        ],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "0.875rem" }],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        "soft-xs": "0 1px 2px 0 rgb(0 0 0 / 0.03)",
        "soft-sm": "0 2px 4px 0 rgb(0 0 0 / 0.05)",
        "soft": "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.03)",
        "soft-md": "0 6px 10px -2px rgb(0 0 0 / 0.06), 0 4px 6px -2px rgb(0 0 0 / 0.04)",
        "soft-lg": "0 10px 15px -3px rgb(0 0 0 / 0.06), 0 4px 6px -4px rgb(0 0 0 / 0.05)",
        "soft-xl": "0 20px 25px -5px rgb(0 0 0 / 0.06), 0 10px 10px -6px rgb(0 0 0 / 0.04)",
        "soft-2xl": "0 25px 50px -12px rgb(0 0 0 / 0.15)",
        "card": "0 2px 8px -1px rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.03)",
        "card-hover": "0 8px 24px -4px rgba(0, 0, 0, 0.08), 0 4px 8px -4px rgba(0, 0, 0, 0.04)",
        "btn-primary": "0 4px 14px 0 rgba(13, 148, 136, 0.35)",
        "btn-success": "0 4px 14px 0 rgba(34, 197, 94, 0.35)",
        "btn-danger": "0 4px 14px 0 rgba(239, 68, 68, 0.35)",
        "btn-warning": "0 4px 14px 0 rgba(245, 158, 11, 0.35)",
        "btn-info": "0 4px 14px 0 rgba(59, 130, 246, 0.35)",
        "sidebar": "4px 0 24px -4px rgba(0, 0, 0, 0.1)",
      },
      spacing: {
        "4.5": "1.125rem",
        "5.5": "1.375rem",
        "18": "4.5rem",
        "22": "5.5rem",
        "sidebar": "280px",
        "sidebar-collapsed": "80px",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "fade-in-up": "fadeInUp 0.4s ease-out",
        "fade-in-down": "fadeInDown 0.4s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "slide-in-left": "slideInLeft 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "bounce-in": "bounceIn 0.4s ease-out",
        "pulse-soft": "pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2s infinite linear",
        "spin-slow": "spin 3s linear infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        bounceIn: {
          "0%": { opacity: "0", transform: "scale(0.3)" },
          "50%": { transform: "scale(1.05)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "sidebar-gradient": "linear-gradient(195deg, #1a1f37 0%, #252b42 100%)",
        "primary-gradient": "linear-gradient(195deg, #14b8a6 0%, #0d9488 100%)",
        "success-gradient": "linear-gradient(195deg, #34d399 0%, #22c55e 100%)",
        "info-gradient": "linear-gradient(195deg, #60a5fa 0%, #3b82f6 100%)",
        "warning-gradient": "linear-gradient(195deg, #fbbf24 0%, #f59e0b 100%)",
        "danger-gradient": "linear-gradient(195deg, #f87171 0%, #ef4444 100%)",
        "dark-gradient": "linear-gradient(195deg, #1e293b 0%, #0f172a 100%)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms")({
      strategy: "class",
    }),
    require("tailwindcss-animate"),
  ],
};

export default config;
