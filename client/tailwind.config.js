/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#14213d", paper: "#f2f5f8", brand: "#1f6f8b", mist: "#dbe4ec" },
      fontFamily: { sans: ['"Bricolage Grotesque"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
