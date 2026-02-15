/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    theme: {
      extend: {
        colors: {
          Primary: "#4F46E5",
          Accent: "#22D3EE",
          tasklyRed: "#db4c3f",
          sidebar: "#fafafa",
          darkBg: "#1f1f1f",
          gradientBg: "linear-gradient(135deg, #EEF2FF 0%, #E0F7FA 100%)"
        },
      },
    },
  },
  plugins: [],
};
