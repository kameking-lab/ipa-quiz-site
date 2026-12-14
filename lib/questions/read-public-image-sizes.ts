import { join } from "node:path";
import sharp from "sharp";
import khkImages from "@/data/questions/khk-kagaku/image-assets.json";
import { KHK_IMAGE_LOADERS } from "@/data/questions/khk-kagaku/assets.server";
import type { QuestionImageSizes } from "./types";

const khkPrefix = "/api/qualification-assets/khk-kagaku/";
const allowedKhkFiles = new Set(khkImages.map(path => path.replace(/^images\//, "")));

// Run while generating the question corpus, or for one page in development.
// The deployed page only needs the dimensions of the figures on that question.
export async function readPublicImageSizes(urls: string[], root = process.cwd()): Promise<QuestionImageSizes> {
  const sizes: QuestionImageSizes = {};
  for (let i = 0; i < urls.length; i += 16) {
    await Promise.all(urls.slice(i, i + 16).map(async url => {
      try {
        if (url.startsWith("//") || decodeURIComponent(url).split(/[\\/]/).includes("..")) return;
        const asset = new URL(url, "https://www.kakomon-ai.jp");
        if (asset.origin !== "https://www.kakomon-ai.jp" && asset.origin !== "https://kakomon-ai.jp") return;
        const pathname = decodeURIComponent(asset.pathname);
        let input: Buffer | string = join(root, "public", pathname);
        if (pathname.startsWith(khkPrefix)) {
          const file = pathname.slice(khkPrefix.length);
          if (!allowedKhkFiles.has(file)) return;
          input = await KHK_IMAGE_LOADERS[file]();
        }
        const { autoOrient } = await sharp(input).metadata();
        if (autoOrient.width > 0 && autoOrient.height > 0) sizes[url] = autoOrient;
      } catch {
        // External, missing and unsupported images use the page's CSS reservation.
      }
    }));
  }
  return sizes;
}
