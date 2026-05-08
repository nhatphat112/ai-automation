import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        slate: "#1e293b",
        mist: "#e2e8f0",
        signal: "#f97316"
      }
    }
  },
  plugins: []
};

export default config;
