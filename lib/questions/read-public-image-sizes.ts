import { join } from "node:path";
import sharp from "sharp";
import { KHK_IMAGE_LOADERS } from "@/data/questions/khk-kagaku/assets.server";
import type { QuestionImageSizes } from "./types";

const siteOrigin = "https://www.kakomon-ai.jp";
const khkPrefix = "/api/qualification-assets/khk-kagaku/";

export async function readPublicImageSizes(urls: string[], root = process.cwd()): Promise<QuestionImageSizes> {
  const sizes: QuestionImageSizes = {};
  for (let offset = 0; offset < urls.length; offset += 16) {
    await Promise.all(urls.slice(offset, offset + 16).map(async url => {
      try {
        const asset = new URL(url, siteOrigin);
        if (asset.origin !== siteOrigin && asset.origin !== "https://kakomon-ai.jp") return;
        const pathname = decodeURIComponent(asset.pathname);
        if (pathname.includes("\\") || pathname.split("/").includes("..")) return;
        let input: string | Buffer = join(root, "public", pathname);
        if (pathname.startsWith(khkPrefix)) {
          const file = pathname.slice(khkPrefix.length);
          if (!Object.hasOwn(KHK_IMAGE_LOADERS, file)) return;
          input = await KHK_IMAGE_LOADERS[file]();
        }
        const { autoOrient: { width, height } } = await sharp(input).metadata();
        if (width > 0 && height > 0) sizes[url] = { width, height };
      } catch {
        // Missing and unsupported files use the page's CSS reservation.
      }
    }));
  }
  return sizes;
}
