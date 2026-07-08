/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: "#10142A",
          soft: "#171C38",
          surface: "#1D2348",
          line: "#2C3466",
        },
        gold: {
          DEFAULT: "#D9A657",
          bright: "#F0C481",
          dim: "#8A6A38",
        },
        teal: {
          DEFAULT: "#5FB4A2",
          dim: "#3A6E64",
        },
        ink: {
          DEFAULT: "#F4F1E8",
          muted: "#A9AFCC",
          faint: "#6B7299",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      backgroundImage: {
        "compass-glow":
          "radial-gradient(circle at 50% 30%, rgba(217,166,87,0.18), transparent 60%)",
      },
    },
  },
  plugins: [],
};
