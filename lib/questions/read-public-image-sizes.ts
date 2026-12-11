import { join } from "node:path";
import sharp from "sharp";
import khkImages from "@/data/questions/khk-kagaku/image-assets.json";
import { KHK_IMAGE_LOADERS } from "@/data/questions/khk-kagaku/assets.server";
import type { QuestionImageSizes } from "./types";

const khkPrefix = "/api/qualification-assets/khk-kagaku/";
const allowedKhkFiles = new Set(khkImages.map(path => path.replace(/^images\//, "")));

// Run while generating the question page index, or for one page in development.
// The deployed page only needs the dimensions of the figures on that question.
export async function readPublicImageSizes(urls: string[]): Promise<QuestionImageSizes> {
  const sizes: QuestionImageSizes = {};
  for (let i = 0; i < urls.length; i += 16) {
    await Promise.all(urls.slice(i, i + 16).map(async url => {
      if (!url.startsWith("/") || url.startsWith("//") || url.split("/").includes("..")) return;
      try {
        let input: Buffer | string = join(process.cwd(), "public", url);
        if (url.startsWith(khkPrefix)) {
          const file = url.slice(khkPrefix.length);
          if (!allowedKhkFiles.has(file)) return;
          input = await KHK_IMAGE_LOADERS[file]();
        }
        const { autoOrient } = await sharp(input).metadata();
        if (autoOrient) sizes[url] = autoOrient;
      } catch {
        // External, missing and unsupported images use the page's CSS reservation.
      }
    }));
  }
  return sizes;
}
