import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/yobi-liberal-arts-sources.json";

it("publishes the 29 reproducible liberal-arts questions with all 145 individual explanations", () => {
  const ids = new Set(sources.map(source => source.id));
  const qs = (JSON.parse(readFileSync(join(process.cwd(), "data/questions/yobi-tanto/additional-papers.json"), "utf8")) as Question[]).filter(q => ids.has(q.id));
  const official: Record<number, number> = { 1:5, 2:3, 4:1, 5:1, 6:4, 7:1, 13:2, 14:2, 15:3, 16:3, 17:3, 18:4, 21:4, 22:4, 23:1, 24:4, 25:3, 26:2, 27:2, 28:3, 29:1, 30:4, 31:3, 32:4, 33:2, 34:3, 36:4, 37:5, 38:5 };
  expect(qs).toHaveLength(29);
  expect(qs.reduce((total,q) => total + Object.keys(q.choiceExplanations ?? {}).length, 0)).toBe(145);
  for (const q of qs) expect(Number(q.officialAnswerNumber), q.id).toBe(official[q.qNumber]);
  expect(qs.flatMap(q => [
    ...checkQuestionQuality(q, url => existsSync(join(process.cwd(), "public", url))).map(issue => `${q.id}: ${issue.rule}`),
    ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
  ])).toEqual([]);
});
