import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#f8f4ea",
        oak: "#3f2d1f",
        ember: "#c2410c"
      }
    }
  },
  plugins: []
};

export default config;
