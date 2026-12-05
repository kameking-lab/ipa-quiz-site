import { questionFormatCopy } from "@/lib/questions/format-copy";
import { SITE_BASE_URL } from "./config";

// Change the version when the artwork or renderer changes.
const OG_VERSION = "chihuahua-20261205";
export const DEFAULT_OG_PATH = "/brand/og-" + OG_VERSION + ".png";
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;
export const DEFAULT_OG_IMAGE = {
  url: SITE_BASE_URL + DEFAULT_OG_PATH,
  ...OG_IMAGE_SIZE,
  alt: "過去問AIのチワワ。資格の過去問を1日10問無料で学習",
} as const;

export function socialImageUrl(params: URLSearchParams | Record<string, string>): string {
  const query = new URLSearchParams(params);
  // Use only fields that affect the pixels, so copy edits reuse the cached image.
  query.delete("body");
  query.delete("subtitle");
  query.set("v", OG_VERSION);
  return SITE_BASE_URL + "/api/og?" + query;
}

export function pastQuestionsOgLabel(count: number, kind = "過去問"): string {
  return kind + " " + count.toLocaleString("ja-JP") + "問・解説つき";
}

export function qualificationOgImage(title: string, count: number, type: "exam" | "topic" = "exam", kind = "過去問") {
  return {
    url: socialImageUrl({ type, title, count: String(count), ...(kind === "公式例題" ? { kind } : {}) }),
    ...OG_IMAGE_SIZE,
    alt: questionFormatCopy(title) + " " + pastQuestionsOgLabel(count, kind),
  };
}
