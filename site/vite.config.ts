import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// base "./" → every built URL is relative, so the same output works at
// https://neomaking.github.io/delta-landing/ and on any custom domain.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
