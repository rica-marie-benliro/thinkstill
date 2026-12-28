import { resolve } from "node:path";
import { defineConfig } from "vite";

// Multi-page site: the home page plus one page per technology.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        mucas: resolve(import.meta.dirname, "mucas-4h.html"),
        dehydrator: resolve(import.meta.dirname, "hybrid-solar-dehydrator.html"),
      },
    },
  },
});
