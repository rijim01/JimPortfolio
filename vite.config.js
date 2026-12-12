import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works on GitHub Pages (/JimPortfolio/) and locally.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
