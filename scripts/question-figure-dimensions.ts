import { join } from "node:path";
import sharp from "sharp";
import type { Question } from "@/lib/questions/types";

type Dimensions = NonNullable<Question["figureDimensions"]>[string];

export function createQuestionFigureIndex(root: string) {
  const dimensions = new Map<string, Promise<Dimensions | undefined>>();

  async function readDimensions(pathname: string): Promise<Dimensions | undefined> {
    try {
      const { autoOrient } = await sharp(join(root, "public", decodeURIComponent(pathname))).metadata();
      if (autoOrient.width > 0 && autoOrient.height > 0) return autoOrient;
    } catch {
      // Older and externally hosted figures may lack a local source file.
    }
  }

  return async function addFigureDimensions(question: Question): Promise<Question> {
    const urls = new Set([...question.imageUrls ?? [], ...question.answerImageUrls ?? [],
      ...Object.values(question.choiceImageUrls ?? {})]);
    const figureDimensions = { ...question.figureDimensions };
    for (const src of urls) {
      if (!src || figureDimensions[src]) continue;
      const url = URL.parse(src, "https://www.kakomon-ai.jp");
      if (!url || !["https://www.kakomon-ai.jp", "https://kakomon-ai.jp"].includes(url.origin)) continue;
      if (!dimensions.has(url.pathname)) dimensions.set(url.pathname, readDimensions(url.pathname));
      const size = await dimensions.get(url.pathname);
      if (size) figureDimensions[src] = size;
    }
    return Object.keys(figureDimensions).length > 0 ? { ...question, figureDimensions } : question;
  };
}
