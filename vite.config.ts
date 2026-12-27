import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  build: {
    target: "es2020",
    sourcemap: true,
    cssCodeSplit: true,
    modulePreload: true,
    minify: "esbuild",
    // Read, then deleted, by scripts/prerender.mjs.
    manifest: true
  },
  esbuild: {
    target: "es2020",
    drop: mode === "production" ? ["console", "debugger"] : []
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
