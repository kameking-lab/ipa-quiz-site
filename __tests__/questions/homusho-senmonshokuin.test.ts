import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import papers from "@/data/questions/homusho-senmonshokuin/release-papers.json";
import { EXAM_CONFIGS } from "@/lib/exam-config";

it("法務省専門職員の2026年度基礎能力試験は公開された問11〜30と公式正答・図表を収録する", () => {
  const exam = "homusho-senmonshokuin";
  const session = EXAM_CONFIGS[exam].sessions.find(s => s.session === "kiso");
  expect(session?.expectedQuestions).toBe(30);

  const rows = papers.filter(q => q.year === 2026 && q.session === "kiso")
    .sort((a, b) => a.qNumber - b.qNumber);
  const pdf = "https://www.jinji.go.jp/content/000018495.pdf";
  // 人事院「U−2026 基礎能力」正答番号表（PDF 37ページ）
  const answers = [5, 4, 3, 4, 1, 1, 5, 4, 2, 4, 3, 5, 3, 4, 2, 1, 5, 2, 5, 1];
  expect(rows).toHaveLength(answers.length);
  rows.forEach((q, index) => {
    const n = index + 11;
    expect(q.id).toBe(`${exam}-2026-annual-kiso-q${n}`);
    expect(q.qNumber).toBe(n);
    expect(q.answer).toBe("アイウエオ"[answers[index] - 1]);
    expect(q.officialAnswerNumber).toBe(answers[index]);
    expect(q.sourceAnswerUrl).toBe(`${pdf}#page=37`);
    expect(Object.keys(q.choiceExplanations)).toEqual(Object.keys(q.choices));
    if ([16, 17, 21, 22, 23, 24, 30].includes(n)) {
      expect(q.hasImage).toBe(true);
      expect(q.imageUrls).toHaveLength(1);
      expect(existsSync(join("public", q.imageUrls![0]))).toBe(true);
    }
  });
});
