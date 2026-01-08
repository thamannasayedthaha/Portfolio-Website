/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Montserrat"', '"Outfit"', 'sans-serif'],
                mono: ['"Space Mono"', 'monospace'],
                handwriting: ['"Lazydog"', '"Comic Sans MS"', 'sans-serif'],
                'lazydog': ['"Chewy"', 'cursive'],
            },
            colors: {
                'paper-bg': '#fcfcfc',
                'grid-line': '#e5e5e5',
            },
            animation: {
                'spin-slow': 'spin 3s linear infinite',
            }
        },
    },
    plugins: [],
}
