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
            },
            fontFamily: {
                display: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'grid-sm': "linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)",
            },
        },
    },
    plugins: [require('@tailwindcss/forms')],
}
