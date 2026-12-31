/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ramadan: {
          dark: "#0D2F2F",
          teal: "#144242",
          lightTeal: "#1E5A5A",
          gold: "#F4A236",
          goldLight: "#F9C36B",
          bg: "#F4F7F6",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        arabic: ["Amiri", "serif"],
      },
    },
  },
  plugins: [],
};
