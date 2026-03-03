/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                primary: '#144bb8',
                'primary-dark': '#0a2a6c',
                'background-dark': '#0B0F19',
                'surface-dark': '#1a2232',
                'accent-gold': '#C5A96F',
                /* MCP Colors */
                "cream": "#F9F6F1",
                "beige-light": "#F2EBE1",
                "sand": "#E5D9C8",
                "tobacco": "#8D6E4A",
                "tobacco-dark": "#6B5238",
                "charcoal-warm": "#2C2824",
            },
            fontFamily: {
                display: ['Inter', 'sans-serif'],
                serif: ["Playfair Display", "serif"],
                sans: ["Plus Jakarta Sans", "sans-serif"],
            },
            backgroundImage: {
                'grid-sm': "linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)",
            },
        },
    },
    plugins: [require('@tailwindcss/forms')],
}
