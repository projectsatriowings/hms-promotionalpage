import type { Config } from "tailwindcss";
/* EDIT HERE: exact Atriowings HMS brand palette */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      primary: "#005954", hover: "#338b85", aqua: "#5dc1b9", mint: "#d5ffff",
      ice: "#EBF9F8", canvas: "#F4FBFB", borderline: "#CBE7E4", ink: "#0A2524",
      muted: "#3D615E", success: "#059669", amber: "#D97706", emergency: "#DC2626",
    },
    fontFamily: { display: ["var(--font-sora)", "sans-serif"], sans: ["var(--font-inter)", "sans-serif"] },
    boxShadow: {
      depth: "0 1px 2px rgba(10,37,36,.06), 0 12px 32px -12px rgba(0,89,84,.22), 0 32px 64px -32px rgba(10,37,36,.25)",
      glow: "0 0 0 1px rgba(93,193,185,.35), 0 18px 50px -12px rgba(93,193,185,.55)",
      tile: "inset 0 1px 0 rgba(255,255,255,.9), inset 0 -3px 0 rgba(0,89,84,.18), 0 10px 20px -8px rgba(0,89,84,.45)",
    },
  } },
  plugins: [],
};
export default config;
