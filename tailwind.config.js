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
            }
        }
    },
    plugins: [],
}

