import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { isPracticeReadyQuestion, shuffleChoices } from "@/lib/questions/filter";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { ChoiceKey, Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/import-sources.json";

const ids = new Set(sources.map(source => source.id));
const files = ["dekyo-charge-2/site-gaps-2026-second.json", "kyoin-hiroshima/release-papers.json", "kyoin-kobe/release-papers.json"];
const questions = files.flatMap(file => JSON.parse(readFileSync(join(process.cwd(), "data/questions", file), "utf8")) as Question[])
  .filter(q => ids.has(q.id));
const imageExists = (url: string) => existsSync(join(process.cwd(), "public", url));

it("checks 62 analog and four teacher questions with six explicit holds", () => {
  expect(questions).toHaveLength(66);
  expect(new Set(questions.map(q => q.id)).size).toBe(66);
  expect(questions.filter(q => q.exam === "dekyo-charge-2")).toHaveLength(62);
  expect(questions.filter(q => q.exam === "kyoin-hiroshima")).toHaveLength(2);
  expect(questions.filter(q => q.exam === "kyoin-kobe")).toHaveLength(2);
  const held = [
    "dekyo-charge-2-2026-second-gakka-q10",
    "dekyo-charge-2-2026-second-gakka-q13",
    "kyoin-hiroshima-2026-annual-senmon-koko-komin-01",
    "kyoin-hiroshima-2026-annual-senmon-koko-komin-03",
    "kyoin-kobe-2026-annual-senmon-yogo-02",
    "kyoin-kobe-2026-annual-senmon-yogo-03",
  ];
  expect(questions.filter(q => q.needsReview).map(q => q.id).sort()).toEqual(held);
  expect(questions.filter(isPracticeReadyQuestion)).toHaveLength(60);
  const failures = questions.flatMap(q => [
    ...checkQuestionQuality(q, imageExists).map(issue => `${q.id}: ${issue.rule}`),
    ...(isPracticeReadyQuestion(q) === held.includes(q.id) ? [`${q.id}: unexpected publication status`] : []),
  ]);
  expect(failures).toEqual([]);
  for (const q of questions) {
    expect(choiceDisplayLabel(q, q.answer as ChoiceKey), q.id).toBe(String(q.officialAnswerNumber));
    expect(shuffleChoices(q), q.id).toBe(q);
    expect(displayQuestionExplanation(q, q.explanation), q.id).toBe(q.explanation);
  }
  const first = questions.find(q => q.id === "dekyo-charge-2-2026-second-gakka-q1")!;
  expect(first.officialQuestionLabel).toBe("1（ア）");
  expect(first.officialAnswerNumber).toBe("3");
  expect(first.choices?.ウ).toBe("30");
});

it("distinguishes the basic interface from a bit-rate conversion in law question 2", () => {
  const q = questions.find(q => q.id === "dekyo-charge-2-2026-second-gakka-q48")!;
  expect(q.officialAnswerNumber).toBe("1");
  for (const text of [q.explanation, q.choiceExplanations?.ア, q.choiceExplanations?.イ, q.choiceExplanations?.ウ]) {
    expect(text).toContain("基本インターフェースで1回線");
  }
  expect(q.explanation).toContain("毎秒64キロビット換算");
});
