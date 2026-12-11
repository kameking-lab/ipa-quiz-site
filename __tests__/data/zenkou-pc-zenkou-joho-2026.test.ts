import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { ZENKOU_JOHO_QUESTIONS } from "@/data/questions/zenkou-joho";
import { ZENKOU_PC_QUESTIONS } from "@/data/questions/zenkou-pc";
import { questionReferenceLabel } from "@/lib/questions/reference-label";

const pc = ZENKOU_PC_QUESTIONS.filter(q => q.year === 2026 && q.season === "first");
const joho = ZENKOU_JOHO_QUESTIONS.filter(q => q.year === 2026 && q.season === "early");

it("第76回情報技術検定の全科目を選択言語の両方を含めて収録する", () => {
  for (const [session, count] of Object.entries({
    "joho-hardware": 35, "joho-programming": 5, "joho-level2": 26, "joho-level3": 32,
  })) {
    const questions = joho.filter(q => q.session === session);
    expect(new Set(questions.map(q => q.officialQuestionLabel)).size).toBe(count);
  }
});

it("第51回パソコン利用技術検定の筆記と実技を全級で出題できる", () => {
  for (const [session, count] of Object.entries({
    "gakka-I": 76, "gakka-II": 78, "gakka-III": 100,
    "pc-practical-1": 5, "pc-practical-2": 1, "pc-practical-3": 1,
  })) {
    const questions = pc.filter(q => q.session === session);
    expect(questions).toHaveLength(count);
    expect(new Set(questions.map(q => q.id)).size).toBe(count);
  }
});

it("第51回実技の図表と解答例を参照でき、1級の配布データを区別できる", () => {
  for (const q of pc.filter(q => q.session.startsWith("pc-practical-"))) {
    expect(q.imageUrls?.length).toBeGreaterThan(0);
    for (const url of [...(q.imageUrls ?? []), ...(q.answerImageUrls ?? [])]) {
      expect(existsSync(`public${url}`), url).toBe(true);
    }
    expect(q.modelAnswerAuthority).toBe("official");
    if (q.session === "pc-practical-1") {
      const zip = q.officialReferenceUrls?.find(url => url.endsWith("/51pc_data.zip"));
      expect(questionReferenceLabel(q, zip ?? "")).toBe("1級実技の公式データ（ZIP）");
    }
  }
});
