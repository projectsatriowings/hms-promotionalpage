import type { Config } from "tailwindcss";
/* EDIT HERE: exact Atriowings HMS brand palette */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      primary: "#16A36B", hover: "#0F754C", aqua: "#79D1A7", mint: "#E4F6EE",
      ice: "#E2F0EC", canvas: "#E4F6EE", borderline: "#93C4B8", ink: "#072E26",
      muted: "#0F5C4C", success: "#16A36B", amber: "#0F754C", emergency: "#0A4D31",
    },
    fontFamily: { display: ["var(--font-sora)", "sans-serif"], sans: ["var(--font-inter)", "sans-serif"] },
    boxShadow: {
      depth: "0 1px 2px rgba(7,46,38,.08), 0 12px 32px -12px rgba(15,92,76,.22), 0 32px 64px -32px rgba(7,46,38,.25)",
      glow: "0 0 0 1px rgba(121,209,167,.4), 0 18px 50px -12px rgba(121,209,167,.55)",
      tile: "inset 0 1px 0 rgba(255,255,255,.9), inset 0 -3px 0 rgba(15,92,76,.18), 0 10px 20px -8px rgba(11,69,57,.4)",
    },
  } },
  plugins: [],
};
export default config;
