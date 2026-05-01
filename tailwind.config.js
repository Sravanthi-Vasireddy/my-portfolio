/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#06070d",
        surface: "#0f1322",
        stroke: "rgba(255, 255, 255, 0.12)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.05), 0 20px 60px rgba(53, 105, 255, 0.25)"
      },
      backgroundImage: {
        "mesh-gradient":
          "radial-gradient(circle at 15% 20%, rgba(96, 165, 250, 0.25), transparent 45%), radial-gradient(circle at 85% 15%, rgba(168, 85, 247, 0.22), transparent 40%), radial-gradient(circle at 80% 80%, rgba(20, 184, 166, 0.2), transparent 45%), radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.2), transparent 45%)"
      }
    }
  },
  plugins: []
};
