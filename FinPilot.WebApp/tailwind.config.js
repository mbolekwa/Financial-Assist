/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 12px 30px rgba(28, 25, 23, 0.08)'
      }
    }
  },
  plugins: []
};

