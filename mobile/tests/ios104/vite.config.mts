import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
export default defineConfig({
  root: path("./"),
  envDir: false,
  base: "./",
  plugins: [tailwind()],
  resolve: {
    dedupe: ["react", "react-dom", "@capacitor/core"],
    alias: {
      "next/link": path("../../src/shims/link.tsx"),
      "next/navigation": path("../../src/shims/navigation.ts"),
      "next/dynamic": path("../../src/shims/dynamic.tsx"),
      "server-only": path("../../../test-stubs/server-only.ts"),
      "@": path("../../../"),
    },
  },
  define: { "process.env": "{}" },
  css: { postcss: { plugins: [] } },
  build: { target: "safari15", outDir: path("../../build/ios104-fixture"), emptyOutDir: true },
});
