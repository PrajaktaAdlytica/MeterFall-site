import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { articles, meta, modules } from "./src/data";

const publicRoutes = [
  ...Object.keys(meta).filter((route) => route !== "/"),
  ...modules.map(({ slug }) => `/products/${slug}`),
  ...articles.map(({ slug }) => `/resources/${slug}`),
  "/legal/privacy",
  "/legal/terms",
];

export default defineConfig({
  plugins: [
    react(),
    {
      name: "static-route-entrypoints",
      async writeBundle({ dir }) {
        if (!dir) return;
        const index = join(dir, "index.html");
        await Promise.all(
          publicRoutes.map(async (route) => {
            const directory = join(dir, route);
            await mkdir(directory, { recursive: true });
            await copyFile(index, join(directory, "index.html"));
          }),
        );
      },
    },
  ],
  build: {
    target: "es2022",
    rollupOptions: { output: { manualChunks: { motion: ["gsap", "lenis"] } } },
  },
});
