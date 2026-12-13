import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { RINSHO_KENSAGISHI_QUESTIONS } from "@/data/questions/rinsho-kensagishi";
import incoming from "@/data/questions/rinsho-kensagishi/pr759-remaining9.json";
import preexisting2025 from "@/docs/evidence/k9-pr759-20261110/original-questions/2025-annual-pm-batch1.json";
import preexisting2026 from "@/docs/evidence/k9-pr759-20261110/original-questions/2026-annual-pm-batch1.json";
import partial75 from "@/docs/evidence/k9-pr759-20261110/original-questions/partial75-20261011.json";
import text3 from "@/docs/evidence/k9-pr759-20261110/original-questions/public-text3-20261015.json";
import receipt from "@/docs/evidence/k9-pr759-20261110/RECHECK.json";
import { isCompleteSelectionCorrect } from "@/lib/questions/answers";

describe("PR759 partial adoption against current main", () => {
  it("adds only nine missing originals and preserves all 106 accepted questions", () => {
    const originals = [...preexisting2025, ...preexisting2026, ...partial75, ...text3].filter(q => !q.needsReview);
    const byId = new Map(originals.map(q => [q.id, q]));
    const previous = RINSHO_KENSAGISHI_QUESTIONS.filter(q => byId.has(q.id));
    expect(incoming).toHaveLength(9);
    expect(originals).toHaveLength(receipt.baselineCount);
    expect(createHash("sha256").update(JSON.stringify(originals)).digest("hex")).toBe(receipt.baselineSha256);
    expect(previous.map(q => q.id)).toEqual(originals.map(q => q.id));
    for (const q of previous) {
      const original = byId.get(q.id)!;
      expect({ ...q, explanation: original.explanation }, q.id).toEqual(original);
    }
    for (const q of incoming) expect(RINSHO_KENSAGISHI_QUESTIONS.filter(item => item.id === q.id)).toEqual([q]);
    expect(new Set(RINSHO_KENSAGISHI_QUESTIONS.map(q => q.id)).size).toBe(RINSHO_KENSAGISHI_QUESTIONS.length);
  });

  it("retains official keys, selection counts and unchanged official figures", () => {
    for (const row of receipt.rows) {
      const q = RINSHO_KENSAGISHI_QUESTIONS.find(q => q.id === row.id)!;
      expect(q.answer).toEqual(row.answer);
      expect(q.officialAnswerNumber).toBe(row.officialAnswerNumber);
      expect(q.requiredSelections).toBe(row.requiredSelections);
      for (const image of row.images) {
        expect(q.imageUrls).toContain(image.url);
        expect(createHash("sha256").update(readFileSync(`public${image.url}`)).digest("hex")).toBe(image.sha256);
      }
    }
    for (const n of [12, 19]) {
      const q = RINSHO_KENSAGISHI_QUESTIONS.find(q => q.id === `rinsho-kensagishi-2025-annual-pm-q${n}`)!;
      expect(q.requiredSelections).toBe(1);
      const answers = q.answer as string[];
      for (const answer of answers) expect(isCompleteSelectionCorrect(q.answer, [answer], 1)).toBe(true);
      expect(isCompleteSelectionCorrect(q.answer, answers, 1)).toBe(false);
    }
  });
});
