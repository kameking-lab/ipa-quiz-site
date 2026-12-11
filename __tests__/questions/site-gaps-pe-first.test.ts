import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { loadPeFirstPaper } from "@/lib/exam-library/pe-first";
import { PE_FIRST_CATALOG } from "@/lib/exam-library/pe-first-catalog";
import { isScorableQuestion } from "@/lib/exam-library-model";
import sources from "@/reports/site-gaps-20261211/pe-first-sources.json";

it("loads all six pinned 2026 papers with 160 scorable questions and their original figures", () => {
  expect(sources.map(source => source.count)).toEqual([30,15,35,30,15,35]);
  let total = 0;
  const failures: string[] = [];
  for (const source of sources) {
    const entry = PE_FIRST_CATALOG.find(entry => entry.id === source.paperId)!;
    expect(entry.date).toBe("2026-11-22");
    expect(entry.dateKind).toBe("exam");
    const paper = loadPeFirstPaper(source.paperId)!;
    expect(paper, source.paperId).not.toBeNull();
    expect(paper).toHaveLength(source.count);
    expect(paper.map(q => q.id)).toEqual(source.questionIds);
    expect(paper.filter(isScorableQuestion)).toHaveLength(source.count);
    for (const q of paper) {
      total++;
      const hash = createHash("sha256").update(q.text).digest("hex");
      const explanation = q.choiceExplanation;
      if (!explanation || explanation.sourceHash !== hash || explanation.correctChoice !== q.correctChoice ||
        explanation.choices.length !== q.choiceCount || new Set(explanation.choices.map(c => c.number)).size !== q.choiceCount ||
        explanation.choices.some(c => c.reason.trim().length < 15 || c.verdict !== (c.number === q.correctChoice ? "correct" : "incorrect"))) {
        failures.push(q.id + ": invalid explanation");
      }
      expect(q.presentation?.sourceHash).toBe(hash);
      for (const figure of q.presentation?.figures ?? []) {
        expect(existsSync(join(process.cwd(), "public", figure.src)), q.id).toBe(true);
        expect(figure.width).toBeGreaterThan(0);
        expect(figure.height).toBeGreaterThan(0);
      }
    }
  }
  expect(total).toBe(160);
  expect(failures).toEqual([]);
});
