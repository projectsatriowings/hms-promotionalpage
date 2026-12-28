import type { Config } from "tailwindcss";
/* EDIT HERE: exact Atriowings HMS brand palette */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      primary: "#005954", hover: "#00423E", aqua: "#7FB5B2", mint: "#CDEEE2",
      ice: "#E6F2F1", canvas: "#E6F2F1", borderline: "#7FB5B2", ink: "#002E2B",
      muted: "#00423E", success: "#059669", amber: "#005954", emergency: "#002E2B",
      emeraldBtn: "#059669", emeraldLight: "#10A37F",
    },
    fontFamily: { display: ["var(--font-sora)", "sans-serif"], sans: ["var(--font-inter)", "sans-serif"] },
    boxShadow: {
      depth: "0 1px 2px rgba(0,46,43,.08), 0 12px 32px -12px rgba(0,89,84,.22), 0 32px 64px -32px rgba(0,46,43,.25)",
      glow: "0 0 0 1px rgba(127,181,178,.45), 0 18px 50px -12px rgba(16,163,127,.45)",
      tile: "inset 0 1px 0 rgba(255,255,255,.9), inset 0 -3px 0 rgba(0,89,84,.18), 0 10px 20px -8px rgba(0,46,43,.35)",
    },
  } },
  plugins: [],
};
export default config;
