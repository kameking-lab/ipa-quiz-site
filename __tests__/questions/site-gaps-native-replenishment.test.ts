import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { Question } from "@/lib/questions/types";
import { KYOIN_TOKYO_2026_SENMON } from "@/data/questions/kyoin-tokyo/2026-senmon";
import sources from "@/reports/site-gaps-20261211/native-replenishment-sources.json";

const all = ["kokka-ippan-dai/additional-papers.json", "kokka-ippan-kou/release-papers.json", "kyoin-tokyo/additional-papers.json"]
  .flatMap(file => JSON.parse(readFileSync(join(process.cwd(), "data/questions", file), "utf8")) as Question[])
  .concat(KYOIN_TOKYO_2026_SENMON);
const ids = new Set(sources.map(source => source.id));
const questions = all.filter(q => ids.has(q.id));
const imageExists = (url: string) => existsSync(join(process.cwd(), "public", url));

it("completes the selected civil-service papers and Tokyo elementary-school questions", () => {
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
  expect(questions.flatMap(q => [
    ...checkQuestionQuality(q, imageExists).map(issue => `${q.id}: ${issue.rule}`),
    ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
  ])).toEqual([]);
  for (const source of sources) {
    const q = questions.find(q => q.id === source.id)!;
    expect(String(q.officialAnswerNumber), q.id).toBe(source.answer);
    expect(q.sourcePdfUrl, q.id).toBe(source.source);
  }
});
