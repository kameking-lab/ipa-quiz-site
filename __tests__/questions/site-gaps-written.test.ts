import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import { PRACTICE_SESSIONS } from "@/lib/questions/practice-session";
import { projectQuizPool } from "@/lib/questions/quiz-pool-build";
import { parseQuizPoolQuery, selectQuizPool } from "@/lib/questions/quiz-pool-index";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { filterQuestions, isPracticeReadyQuestion } from "@/lib/questions/filter";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { ExamCode, Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/written-sources.json";

it("connects 28 written questions with explicitly unofficial educational examples", () => {
  const ids = new Set(sources.map(source => source.id));
  const exams = [...new Set(sources.map(source => source.exam as ExamCode))];
  const qs = exams.flatMap(exam => JSON.parse(readFileSync(join(process.cwd(), "data/questions", exam, "additional-papers.json"), "utf8")) as Question[]).filter(q => ids.has(q.id));
  expect(qs).toHaveLength(28);
  expect(qs.flatMap(q => [
    ...checkQuestionQuality(q, url => existsSync(join(process.cwd(), "public", url))).map(issue => `${q.id}: ${issue.rule}`),
    ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
  ])).toEqual([]);
  for (const q of qs) {
    expect(q.type).toBe("essay");
    expect(q.questionNotice).toContain("公式解答ではありません");
    expect(q.modelAnswerAuthority).toBe("independent");
    expect(q.officialAnswerExample).toBeUndefined();
    expect(PRACTICE_SESSIONS).toContain(q.session);
    expect(EXAM_CONFIGS[q.exam].sessions.some(s => s.session === q.session), q.id).toBe(true);
    expect(loadAdditionalPapers(q.exam)?.some(registered => registered.id === q.id), q.id).toBe(true);
  }
});

it("stores the full example separately from the commentary for each newly released essay", () => {
  for (const [exam, numbers] of [
    ["homusho-senmonshokuin", [1, 2, 3, 4]],
    ["saibansho-ippan-dai", [1]],
  ] as const) {
    const papers = loadAdditionalPapers(exam)!.filter(q => q.type === "essay" && q.year === 2026);
    expect(papers.map(q => q.qNumber)).toEqual(numbers);
    for (const q of papers) {
      expect(q.modelAnswer).toContain("過去問AIが独自に作成した学習用参考例");
      expect(q.explanation).toBeTruthy();
      expect(q.explanation).not.toContain(q.modelAnswer);
      expect(q.sourcePdfUrl).toMatch(/#page=\d+$/);
    }
  }
});

it("serves every educational example in both practice pools without a review score", async () => {
  for (const exam of new Set(sources.map(source => source.exam as ExamCode))) {
    const questions = await getQuestionsForExam(exam);
    const index = projectQuizPool(questions);
    const expected = sources.filter(source => source.exam === exam);
    for (const { id, session } of expected) {
      const params = new URLSearchParams({ mode: "random", exam, session });
      const query = parseQuizPoolQuery(params);
      expect(filterQuestions(questions, query.filter).map(q => q.id)).toContain(id);
      expect(selectQuizPool(query, new Map([[exam, index]])).poolIds).toContain(id);
      expect(index.rows.find(row => row[0] === id)?.[8]).toBe(0);
    }
  }
  const [essay] = loadAdditionalPapers("homusho-senmonshokuin")!;
  expect(answerInputIssue({ ...essay, modelAnswer: " " })).toBeTruthy();
  expect(answerInputIssue({ ...essay, modelAnswerAuthority: undefined })).toBeTruthy();
});

it.each([
  ["rodo-kijun-kantokukan", "kiso"],
  ["kokka-ippan-kou", "kiso"],
  ["kaijo-hoan-gakko", "kiso-special"],
  ["zaimu-senmonkan", "senmon"],
] as const)("%s starts existing questions from the sessionless random URL", async (exam, session) => {
  const query = parseQuizPoolQuery(new URLSearchParams({ mode: "random", exam }));
  const questions = await getQuestionsForExam(exam);
  const { poolIds } = selectQuizPool(query, new Map([[exam, projectQuizPool(questions)]]));
  expect(query.redirectHref).toBeUndefined();
  expect(query.filter.session).toBe(session);
  const existing = questions.filter(q => q.session === session && q.type === "multiple-choice");
  expect(poolIds.length).toBeGreaterThan(0);
  expect(existing.map(q => q.id)).toEqual(expect.arrayContaining(poolIds));
});
