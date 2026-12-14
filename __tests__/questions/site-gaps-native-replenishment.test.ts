import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/native-replenishment-sources.json";

const all = ["kokka-ippan-dai/additional-papers.json", "kokka-ippan-kou/release-papers.json", "kyoin-tokyo/additional-papers.json"]
  .flatMap(file => JSON.parse(readFileSync(join(process.cwd(), "data/questions", file), "utf8")) as Question[]);
const ids = new Set(sources.map(source => source.id));
const questions = all.filter(q => ids.has(q.id));
const imageExists = (url: string) => existsSync(join(process.cwd(), "public", url));

it("checks all 87 civil-service and Tokyo questions and their publication status", () => {
  expect(questions).toHaveLength(87);
  expect(new Set(questions.map(q => q.id)).size).toBe(87);
  for (const [exam, session, count] of [
    ["kokka-ippan-dai", "senmon-butsuri", 50],
    ["kokka-ippan-dai", "senmon-kenchiku", 33],
    ["kokka-ippan-dai", "senmon-noson", 40],
    ["kokka-ippan-kou", "senmon-ringaku", 40],
  ] as const) {
    const paper = all.filter(q => q.exam === exam && q.year === 2025 && q.session === session);
    expect(paper, session).toHaveLength(count);
    expect(new Set(paper.map(q => q.qNumber)).size, session).toBe(count);
  }
  const held = [
    "kokka-ippan-dai-2025-annual-senmon-butsuri-q03",
    "kokka-ippan-dai-2025-annual-senmon-butsuri-q04",
    "kokka-ippan-dai-2025-annual-senmon-butsuri-q10",
    "kokka-ippan-dai-2025-annual-senmon-butsuri-q11",
    "kokka-ippan-dai-2025-annual-senmon-butsuri-q12",
    "kokka-ippan-dai-2025-annual-senmon-butsuri-q19",
    "kokka-ippan-dai-2025-annual-senmon-kenchiku-q03",
    "kokka-ippan-dai-2025-annual-senmon-kenchiku-q04",
    "kokka-ippan-dai-2025-annual-senmon-kenchiku-q06",
    "kokka-ippan-dai-2025-annual-senmon-kenchiku-q11",
    "kokka-ippan-dai-2025-annual-senmon-kenchiku-q12",
    "kokka-ippan-dai-2025-annual-senmon-kenchiku-q13",
    "kokka-ippan-dai-2025-annual-senmon-kenchiku-q15",
    "kokka-ippan-kou-2025-annual-senmon-ringaku-q30",
    "kyoin-tokyo-2026-annual-senmon-02",
    "kyoin-tokyo-2026-annual-senmon-03",
  ];
  expect(questions.filter(q => q.needsReview).map(q => q.id).sort()).toEqual(held);
  expect(questions.filter(isPracticeReadyQuestion)).toHaveLength(71);
  expect(questions.flatMap(q => [
    ...checkQuestionQuality(q, imageExists).map(issue => `${q.id}: ${issue.rule}`),
    ...(isPracticeReadyQuestion(q) === held.includes(q.id) ? [`${q.id}: unexpected publication status`] : []),
  ])).toEqual([]);
  for (const source of sources) {
    const q = questions.find(q => q.id === source.id)!;
    expect(String(q.officialAnswerNumber), q.id).toBe(source.answer);
    expect(q.sourcePdfUrl, q.id).toBe(source.source);
  }
});

it("keeps the numerator of every fraction in the physics half-life explanation", () => {
  const q = questions.find(q => q.id === "kokka-ippan-dai-2025-annual-senmon-butsuri-q39")!;
  expect(q.explanation).toContain("7N₀/8");
  expect(q.choiceExplanations?.イ).toContain("3N₀/8");
  expect(q.choiceExplanations?.エ).toContain("5N₀/8");
  expect(q.choiceExplanations?.オ).toContain("7N₀/8");
});
