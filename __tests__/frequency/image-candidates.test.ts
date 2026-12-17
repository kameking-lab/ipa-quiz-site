import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import type { FrequencyQuestion } from "../../scripts/frequency/corpus";
import { findImagePairs, QuestionImages, questionPairKey } from "../../scripts/frequency/image-candidates";

function row(id: string, year: number, round: number, url: string, session = "am"): FrequencyQuestion {
  const question = { id, session, question: "", imageUrls: [url] } as Question;
  return { question, sitting: { id: year + "/" + round, year, kind: "sitting", label: "" } };
}

describe("frequency image candidates", () => {
  it("unions image matches across different sittings and keeps exact and perceptual matches distinct", async () => {
    const root = await mkdtemp(join(tmpdir(), "frequency-images-"));
    try {
      await mkdir(join(root, "public"));
      const raw = Buffer.alloc(36 * 36 * 3);
      for (let y = 0; y < 36; y++) {
        for (let x = 0; x < 36; x++) {
          const offset = (y * 36 + x) * 3;
          const cell = (x >> 2) + (y >> 2) * 9;
          raw.fill(cell * 71 % 167, offset, offset + 3);
        }
      }
      const image = sharp(raw, { raw: { width: 36, height: 36, channels: 3 } });
      const png = await image.clone().png().toBuffer();
      await Promise.all([
        writeFile(join(root, "public", "a.png"), png),
        writeFile(join(root, "public", "copy.png"), png),
        writeFile(join(root, "public", "b.webp"), await image.webp({ lossless: true }).toBuffer()),
      ]);
      const rows = [
        row("a", 2021, 1, "/a.png"),
        row("copy", 2023, 1, "/copy.png"),
        row("near", 2024, 1, "/b.webp"),
        row("same-round", 2024, 1, "/b.webp"),
        row("other-section", 2024, 2, "/a.png", "pm"),
        row("missing", 2024, 2, "/missing.png"),
      ];
      const result = await findImagePairs(rows, new QuestionImages(root), 2023);
      expect(result.pairs.size).toBe(5);
      expect(result.pairs.get(questionPairKey(0, 1))?.match).toBe("exact");
      expect(result.pairs.get(questionPairKey(0, 2))?.match).toBe("near");
      expect(result.pairs.has(questionPairKey(2, 3))).toBe(false);
      expect(result.missing).toEqual(new Set(["/missing.png"]));
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
