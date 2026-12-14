import { execFileSync } from "node:child_process";
import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { cpSync, existsSync, unlinkSync } from "node:fs";

const at = (name: string) => fileURLToPath(new URL(name, import.meta.url));
const output = at("../../build/ios106-web");

// Separate entry point for unsigned screenshots only. Never add to mobile/vite.config.ts.
export default defineConfig({
  root: at("./"), envDir: false, base: "./",
  plugins: [tailwind(), {
    name: "offline-shot-assets",
    writeBundle() {
      for (const path of ["fonts", "brand", "mascot", "images/home/event-scenes", "images/home/study-room-mascots", "images/pet-v1"]) {
        const source = at("../../../public/" + path);
        if (existsSync(source)) cpSync(source, output + "/" + path, { recursive: true });
        else {
          // Sparse checkout. Extract only the named assets into the isolated build.
          const archive = output + "/assets.tar";
          execFileSync("git", ["archive", "--output", archive, "HEAD", "public/" + path],
            { cwd: at("../../../"), stdio: "inherit" });
          execFileSync("tar", ["-xf", archive, "--strip-components=1", "-C", output], { stdio: "inherit" });
          unlinkSync(archive);
        }
      }
      // Vite does not run next/font. Reuse the installed Next.js Latin fonts offline.
      for (const file of ["geist-latin.woff2", "geist-mono-latin.woff2"]) {
        cpSync(at("../../../node_modules/next/dist/next-devtools/server/font/" + file), output + "/fonts/" + file);
      }
    },
  }],
  resolve: {
    dedupe: ["react", "react-dom", "@capacitor/core"],
    alias: [
      { find: /^@\/data\/questions$/, replacement: at("./offline.ts") },
      { find: "@/lib/home/home-directory", replacement: at("./offline.ts") },
      { find: "@/mobile/src/study-listening", replacement: at("./listening.ts") },
      { find: "./local-api", replacement: at("./offline.ts") },
      { find: "./login", replacement: at("./offline.ts") },
      { find: "./refresh-rights", replacement: at("./offline.ts") },
      { find: "../src/images", replacement: at("./offline.ts") },
      { find: "@/lib/kisho-study", replacement: at("../../shared/gated-kisho-study.ts") },
      { find: "./kisho-study", replacement: at("../../shared/gated-kisho-study.ts") },
      { find: "@/lib/exam-library/survey-assistant-grading-index", replacement: at("../../shared/granted-paper-grading.ts") },
      { find: "@/lib/exam-library/reference-aware-grading-index", replacement: at("../../shared/granted-paper-grading.ts") },
      { find: "next/link", replacement: at("../../src/shims/link.tsx") },
      { find: "next/navigation", replacement: at("./navigation.ts") },
      { find: "next/dynamic", replacement: at("../../src/shims/dynamic.tsx") },
      { find: "next/image", replacement: at("../../src/shims/image.tsx") },
      { find: "server-only", replacement: at("../../../test-stubs/server-only.ts") },
      { find: "@", replacement: at("../../../") },
    ],
  },
  define: { "process.env": "{}" },
  css: { postcss: { plugins: [] } },
  build: { target: "es2022", outDir: output, emptyOutDir: true, modulePreload: false },
});
