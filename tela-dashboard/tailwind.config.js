/** Configuração do Tailwind CSS do projeto Debitae */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FDF1EC",
          100: "#FBE0D5",
          500: "#E34F19",
          600: "#C84313",
          700: "#A33710",
        },
        ink: {
          900: "#1C1A19",
          700: "#4A4542",
          500: "#7D7672",
          300: "#D9D4D0",
          100: "#F4F1EE",
        },
      },
      fontFamily: {
        logo: ["Unbounded", "sans-serif"],
        sans: ["'Host Grotesk'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
