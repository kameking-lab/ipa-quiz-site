import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { Question } from "@/lib/questions/types";
import extraction from "@/data/qualification-staging/yobi-tanto/sources/2026-liberal-arts.json";
import sources from "@/reports/site-gaps-20261211/yobi-liberal-arts-sources.json";

it("checks 29 liberal-arts questions and 145 explanations and holds the two unreadable formulas", () => {
  const ids = new Set(sources.map(source => source.id));
  const qs = (JSON.parse(readFileSync(join(process.cwd(), "data/questions/yobi-tanto/additional-papers.json"), "utf8")) as Question[]).filter(q => ids.has(q.id));
  const official: Record<number, number> = { 1:5, 2:3, 4:1, 5:1, 6:4, 7:1, 13:2, 14:2, 15:3, 16:3, 17:3, 18:4, 21:4, 22:4, 23:1, 24:4, 25:3, 26:2, 27:2, 28:3, 29:1, 30:4, 31:3, 32:4, 33:2, 34:3, 36:4, 37:5, 38:5 };
  expect(qs).toHaveLength(29);
  expect(qs.reduce((total,q) => total + Object.keys(q.choiceExplanations ?? {}).length, 0)).toBe(145);
  const normalize = (text: string) => text.normalize("NFKC").replace(/\s/g, "")
    .replace(/\(解答欄は、\[No\.\d+\]\)/g, "").replaceAll("–", "−");
  for (const q of qs) {
    const page = extraction.questions.find(row => row.q === q.qNumber)!;
    expect(Number(q.officialAnswerNumber), q.id).toBe(official[q.qNumber]);
    expect(Object.values(page.officialAnswers), q.id).toEqual([String(q.officialAnswerNumber)]);
    expect(q.sourcePdfUrl).toBe(`${page.sourcePdfUrl}#page=${page.pageStart}`);
    // These five formulas have broken glyphs in the PDF text layer. Pages for 36–38 were checked visually.
    if (![24, 25, 36, 37, 38].includes(q.qNumber)) {
      const choices = Object.values(q.choices!).map((value, i) => `${i + 1}.${value}`).join("");
      expect(normalize(q.question + choices), q.id).toBe(normalize(page.raw).split("問〕")[1]);
    }
  }
  const held = [
    "yobi-tanto-2026-annual-liberal-arts-q24",
    "yobi-tanto-2026-annual-liberal-arts-q25",
  ];
  expect(qs.filter(q => q.needsReview).map(q => q.id).sort()).toEqual(held);
  expect(qs.filter(isPracticeReadyQuestion)).toHaveLength(27);
  expect(qs.flatMap(q => [
    ...checkQuestionQuality(q, url => existsSync(join(process.cwd(), "public", url))).map(issue => `${q.id}: ${issue.rule}`),
    ...(isPracticeReadyQuestion(q) === held.includes(q.id) ? [`${q.id}: unexpected publication status`] : []),
  ])).toEqual([]);
});
