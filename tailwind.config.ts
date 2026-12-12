import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { ink: "#080d18", panel: "#101a2b", line: "#1e2b40", cyan: "#4cc9f0", violet: "#9b8cff" } } },
  plugins: []
};
export default config;