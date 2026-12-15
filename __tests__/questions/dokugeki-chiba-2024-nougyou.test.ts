// @vitest-environment node
import { expect, it } from "vitest";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import { QUESTIONS } from "@/data/questions/dokugeki-chiba";
import { appendReplenishedQuestions, publishedQuestions } from "@/data/questions/published";
import { isPracticeReadyQuestion } from "@/lib/questions/practice-readiness";
import { getQuestionCanonicalRepresentative } from "@/lib/seo/question-canonical";
import redirects from "@/lib/seo/question-redirects.generated.json";
import { questionPagePath } from "@/lib/seo/question-url";

const exam = "dokugeki-chiba";
const answerUrl = "https://www.pref.chiba.lg.jp/yakumu/dokugeki/documents/r6dokugekiseitonogyo.pdf";
const officialKey = [
  "5451123124", "5254314354", "5342413315", "2515334242",
  "4352354212", "3154321545", "1522431125", "1245523214",
].join("");
const answerColumns = Array.from({ length: 80 }, (_, i) => i + 1);
// 問41〜44は共通選択肢の安全上の理由で収録対象外。
const importedColumns = answerColumns.filter(n => n < 41 || n > 44);
const letters = "アイウエオ";
const papers = loadAdditionalPapers(exam) ?? [];
const rows = papers.filter(q => q.year === 2024 && q.session === "dokugeki-nougyou");
const pool = publishedQuestions(appendReplenishedQuestions(QUESTIONS, [papers]));

it("照合済みの設問番号、五肢の並び、公式正答、解説を保持する", () => {
  expect(rows.map(q => q.qNumber)).toEqual(importedColumns);
  for (const q of rows) {
    const answer = Number(officialKey[q.qNumber - 1]);
    expect(q.officialAnswerNumber, q.id).toBe(answer);
    expect(q.answer, q.id).toBe(letters[answer - 1]);
    expect(Object.keys(q.choices ?? {}), q.id).toEqual([...letters]);
    expect(Object.keys(q.choiceExplanations ?? {}), q.id).toEqual([...letters]);
    expect(q.sourceAnswerUrl, q.id).toBe(answerUrl);
    if (q.qNumber >= 69) expect(q.question, q.id).toContain(`【（${q.qNumber}）】`);
  }
  expect(rows.find(q => q.qNumber === 33)).toMatchObject({ publicAllowed: false, needsReview: true });
});

it("各小問に本文と選択肢が参照する脚注を過不足なく保持する", () => {
  for (const q of rows) {
    const [body, footnotes = ""] = q.question.split(/\n\n(?=※)/);
    const references = new Set(
      [body, ...Object.values(q.choices ?? {})].join("\n").match(/※[０-９]*/g),
    );
    expect(footnotes.match(/^※[０-９]*/gm) ?? [], q.id).toEqual([...references].sort());
  }
});

it("出題データを結合すると演習対象の75問を取得できる", () => {
  const expected = importedColumns.filter(n => n !== 33);
  const rows = pool.filter(q => q.year === 2024 && q.session === "dokugeki-nougyou");
  expect(rows.map(q => q.qNumber)).toEqual(expected);
  expect(rows.every(isPracticeReadyQuestion)).toBe(true);
});

it("一般と共通の8問では農業用品目の出題位置と一般の正規URLを維持する", () => {
  const sharedNumbers = [1, 3, 5, 6, 7, 8, 9, 10];
  const rows = pool.filter(q =>
    q.year === 2024 && q.session === "dokugeki-nougyou" && sharedNumbers.includes(q.qNumber),
  );
  expect(rows.map(q => q.qNumber)).toEqual(sharedNumbers);
  for (const q of rows) {
    const representative = getQuestionCanonicalRepresentative(pool, q);
    expect(representative.id).toBe(q.id.replace("-nougyou-", "-ippan-"));
    expect(redirects).toHaveProperty([questionPagePath(q)], questionPagePath(representative));
  }
});
