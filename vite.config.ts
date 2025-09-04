import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.tsx"),
      name: "ChatbotWidget",
      formats: ["iife"],            // single IIFE build
      fileName: () => "chatbot-widget.[hash].js",
    },
    rollupOptions: {
      // Force bundle EVERYTHING (nothing left as external)
      external: [],
      output: {
        format: "iife",
        inlineDynamicImports: true,
        manualChunks: undefined,
        globals: {}, // no globals
      },
    },
    target: "es2015",
    minify: "terser",
    sourcemap: false,
    cssCodeSplit: false,
    // VERY IMPORTANT → disables dependency pre-bundling
    commonjsOptions: {
      include: [/node_modules/],
    },
  },
  optimizeDeps: {
    // Ensure react/react-dom are bundled
    include: ["react", "react-dom", "react-redux"],
  },
  server: {
    allowedHosts: ["chatbot-plugin.onrender.com"],
  },
});
