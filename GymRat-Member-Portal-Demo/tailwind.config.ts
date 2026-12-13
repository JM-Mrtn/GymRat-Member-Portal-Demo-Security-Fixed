import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gymred: "#e11d2e",
        gymyellow: "#facc15",
        ink: "#101114",
        panel: "#17191e"
      },
      boxShadow: {
        glow: "0 18px 70px rgba(225, 29, 46, 0.18)"
      }
    }
  },
  plugins: []
};
export default config;
