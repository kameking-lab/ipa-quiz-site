import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import { PRACTICE_SESSIONS } from "@/lib/questions/practice-session";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { ExamCode, Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/written-sources.json";

it("connects 23 written questions with explicitly unofficial educational examples", () => {
  const ids = new Set(sources.map(source => source.id));
  const exams = [...new Set(sources.map(source => source.exam as ExamCode))];
  const qs = exams.flatMap(exam => JSON.parse(readFileSync(join(process.cwd(), "data/questions", exam, "additional-papers.json"), "utf8")) as Question[]).filter(q => ids.has(q.id));
  expect(qs).toHaveLength(23);
  expect(qs.flatMap(q => [
    ...checkQuestionQuality(q, url => existsSync(join(process.cwd(), "public", url))).map(issue => `${q.id}: ${issue.rule}`),
    ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
  ])).toEqual([]);
  for (const q of qs) {
    expect(q.type).toBe("essay");
    expect(q.questionNotice).toContain("公式解答ではありません");
    expect(q.modelAnswerAuthority).toBeUndefined();
    expect(q.officialAnswerExample).toBeUndefined();
    expect(PRACTICE_SESSIONS).toContain(q.session);
    expect(EXAM_CONFIGS[q.exam].sessions.some(s => s.session === q.session), q.id).toBe(true);
    expect(loadAdditionalPapers(q.exam)?.some(registered => registered.id === q.id), q.id).toBe(true);
  }
});

it("answers each subquestion in the financial specialist examples and explanations", () => {
  const paper = JSON.parse(readFileSync(join(process.cwd(), "data/questions/zaimu-senmonkan/additional-papers.json"), "utf8")) as Question[];
  for (const [n, terms] of [
    [2, ["①消滅時効", "②長く続いた", "③援用", "④時効の利益", "⑤さかのぼる", "明渡しを拒める", "明渡しを拒めない"]],
    [4, ["資源配分", "所得再分配", "経済安定化", "公平", "中立", "簡素", "超過累進", "逆進性"]],
    [5, ["正当な理由", "経過措置", "遡及適用", "後入先出法", "先入先出法", "誤謬", "修正再表示"]],
  ] as const) {
    const record = sources.find(s => s.id === `zaimu-senmonkan-2026-annual-kijutsu-q0${n}`)!;
    const q = paper.find(q => q.id === record.id)!;
    expect(q.modelAnswer?.split("\n\n").slice(1).join("\n\n")).toHaveLength(record.referenceCharacters);
    for (const term of terms) {
      expect(q.modelAnswer, q.id).toContain(term);
      expect(q.explanation, q.id).toContain(term);
    }
  }
});
