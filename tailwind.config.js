/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palette taken from the Aviskan Technologies logo
        brand: {
          ink: "#071a3d", // deepest navy, dark sections
          navy: "#0b2a6b", // "Aviskan" wordmark
          blue: "#1766d6", // "A" mark
          sky: "#22a3e3", // light edge of the "A"
          orange: "#f7931e", // swoosh accent
          grey: "#4a5160", // "TECHNOLOGIES"
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Arial",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};
