/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{js,jsx,ts,tsx}",],
    theme: {
        extend: {
            colors: {
                primary: '#111111',
                secondary: '#1a1a1a',
                accent: '#1e293b',
                highlight: '#334155',
                border: '#333333',
                'primary-blue': '#3a86ff',
                'text-light': '#cccccc',
                'dark-bg': '#0f172a',
            },
            backgroundImage: {
                'gradient-dark': 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                'gradient-blue': 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                'text-gradient': 'linear-gradient(to right, #fff, #93c5fd)',
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0", opacity: 0 },
                    to: { height: "var(--radix-accordion-content-height)", opacity: 1 },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)", opacity: 1 },
                    to: { height: "0", opacity: 0 },
                },
                "collapsible-down": {
                    from: { height: "0", opacity: 0 },
                    to: { height: "var(--radix-collapsible-content-height)", opacity: 1 },
                },
                "collapsible-up": {
                    from: { height: "var(--radix-collapsible-content-height)", opacity: 1 },
                    to: { height: "0", opacity: 0 },
                },
                "enter-from-right": {
                    from: { transform: "translateX(20px)", opacity: "0" },
                    to: { transform: "translateX(0)", opacity: "1" },
                },
                "enter-from-left": {
                    from: { transform: "translateX(-20px)", opacity: "0" },
                    to: { transform: "translateX(0)", opacity: "1" },
                },
                "exit-to-right": {
                    from: { transform: "translateX(0)", opacity: "1" },
                    to: { transform: "translateX(20px)", opacity: "0" },
                },
                "exit-to-left": {
                    from: { transform: "translateX(0)", opacity: "1" },
                    to: { transform: "translateX(-20px)", opacity: "0" },
                },
                "fade-in": {
                    from: { opacity: "0" },
                    to: { opacity: "1" },
                },
                "fade-out": {
                    from: { opacity: "1" },
                    to: { opacity: "0" },
                },
                "scale-in": {
                    from: { transform: "scale(0.95)", opacity: "0" },
                    to: { transform: "scale(1)", opacity: "1" },
                },
                "scale-out": {
                    from: { transform: "scale(1)", opacity: "1" },
                    to: { transform: "scale(0.95)", opacity: "0" },
                }
            },
            animation: {
                "accordion-down": "accordion-down 0.25s ease-out",
                "accordion-up": "accordion-up 0.25s ease-out",
                "collapsible-down": "collapsible-down 0.25s ease-out",
                "collapsible-up": "collapsible-up 0.25s ease-out",
                "fade-in": "fade-in 0.2s ease-out",
                "fade-out": "fade-out 0.2s ease-in",
                "scale-in": "scale-in 0.2s ease-out",
                "scale-out": "scale-out 0.2s ease-in"
            }
        }
    },
    plugins: [],
}

