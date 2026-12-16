import { createHash } from "node:crypto";
import { AP_QUESTIONS_2023_SPRING } from "@/data/questions/ap/by-year/2023-spring";
import type { FrequencyDataV2 } from "@/lib/frequency/data";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isPracticeReadyQuestion } from "@/lib/questions/practice-readiness";

export const frequencyFixtureExam = "ap";
export const frequencyFixtureQuestions = AP_QUESTIONS_2023_SPRING
  .filter(q => q.type === "multiple-choice" && !q.hasImage && isPracticeReadyQuestion(q) && !answerInputIssue(q))
  .slice(0, 12)
  .reverse();

/** Synthetic aggregate statistics for real, playable route IDs. */
export function frequencyFixtureFiles() {
  if (frequencyFixtureQuestions.length !== 12) throw new Error("The frequency fixture needs 12 playable questions");
  const revision = "f".repeat(64);
  const data: FrequencyDataV2 = {
    v: 2, revision, y: 2023, d5: 3, dAll: 3,
    s: [[2021, "2021年度春期", "2021-04-18"], [2022, "2022年度春期", "2022-04-17"], [2023, "2023年度春期", "2023-04-16"]],
    h: [["am", [0, 1, 2]]], g: [[2]], u: [[1, 2]], f: [[[0, 0], [1, 1], [2, 1]]],
    tg: frequencyFixtureQuestions.map(() => [0, 1, 2]),
    names: frequencyFixtureQuestions.map((_, i) => `画面試験用の論点 ${i + 1}`),
    k: 3, cuts: [240, 170],
    q: Object.fromEntries(frequencyFixtureQuestions.map((q, i) => [q.id, {
      si: 2, h: 0, g: 0, tg: i,
      // Keep the order different from question-number order, with a tied pair at the top.
      p: i < 2 ? 250 : i < 3 ? 248 - i : i < 7 ? 180 - i : 160 - i,
      l: i < 3 ? 3 : i < 7 ? 2 : 1,
      b: [["ア", 0, 0, 1]],
    }])),
  };
  const bytes = JSON.stringify(data);
  const manifest = [{
    exam: frequencyFixtureExam, source: "questions", revision, auditRevision: revision,
    status: "passed", reviewedAt: "2026-12-16T00:00:00Z", levels: data.k,
    ranking: true, frequentMode: true, dataHash: createHash("sha256").update(bytes).digest("hex"),
  }];
  return { bytes, manifest: JSON.stringify(manifest), data };
}
