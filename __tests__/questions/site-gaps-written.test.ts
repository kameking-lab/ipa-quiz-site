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
