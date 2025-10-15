/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#e11d2e',  // الأحمر الأساسي - يعبر عن هوية Syria Home
          dark: '#1f2937',     // الرمادي الغامق للنصوص والخلفيات الثانوية
          light: '#fef2f2'     // الوردي الفاتح للخلفيات المريحة
        },
      },
      boxShadow: {
        card: '0 10px 30px rgba(225,29,46,.08)', // ظل ناعم للبطاقات
      },
      fontFamily: {
        sans: ['Tajawal', 'ui-sans-serif', 'system-ui'], // خط عربي أنيق
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '3rem',
        },
      },
    },
  },
  plugins: [],
}
