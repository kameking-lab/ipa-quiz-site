import { describe, expect, it } from "vitest";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { isSelfReviewedDescriptiveQuestion } from "@/lib/questions/descriptive";
import { filterQuestions } from "@/lib/questions/filter";
import type { ExamCode, Question } from "@/lib/questions/types";

const pool = (exam: ExamCode): Question[] => QUESTIONS_BY_EXAM[exam] ?? [];
const KIKENBUTSU: ExamCode[] = ["kikenbutsu-otsu1", "kikenbutsu-otsu3", "kikenbutsu-otsu4", "kikenbutsu-otsu5", "kikenbutsu-otsu6", "kikenbutsu-kou", "kikenbutsu-hei"];
const IMAGE_ONLY = /画像のとおり|原問画像|画像内の原文|公式問題画像|原問の選択肢\d/;

describe("k30q: every practice question can be answered", () => {
  it("a written question with an answer is compared with it instead of reaching the choice player", () => {
    const q = pool("kanken-5").find((x) => x.id === "kanken-5-2026-round1-gakka-q40");
    expect(q?.type).toBe("descriptive");
    expect(isSelfReviewedDescriptiveQuestion(q)).toBe(true);
    expect(answerInputIssue(q!)).toBeNull();
  });

  it("practice pools leave out questions that offer no control", () => {
    const essays = pool("st").filter((q) => q.type === "essay");
    expect(essays.length).toBeGreaterThan(0);
    for (const q of essays) expect(answerInputIssue(q)).toBe("essay-not-practicable");
    expect(filterQuestions(pool("st"), { mode: "random", exam: "st" }).some((q) => q.type === "essay")).toBe(false);
  });

  it("flags broken choice data", () => {
    const base = pool("kikenbutsu-otsu4")[0];
    expect(answerInputIssue(base)).toBeNull();
    expect(answerInputIssue({ ...base, choices: { ア: "1" } })).toBe("fewer-than-two-choices");
    expect(answerInputIssue({ ...base, choices: { ...base.choices, イ: " " } })).toBe("empty-choice");
    expect(answerInputIssue({ ...base, answer: "カ" })).toBe("answer-not-in-choices");
  });

  it("危険物 stems and choices are transcribed text, not a page image", () => {
    for (const exam of KIKENBUTSU) {
      const questions = pool(exam);
      expect(questions.length, exam).toBeGreaterThan(0);
      for (const q of questions) {
        expect(q.question, q.id).not.toMatch(IMAGE_ONLY);
        const texts = Object.values(q.choices ?? {});
        // Choice buttons labelled only 1, 2, 3 ... pointed at a page image.
        expect(texts.every((text, i) => text.trim() === String(i + 1)), q.id).toBe(false);
        for (const text of texts) expect(text, q.id).not.toMatch(/原問の選択肢/);
        expect(q.imageUrls ?? [], q.id).not.toContainEqual(expect.stringMatching(/2026-page-|official-page-|kikenbutsu-otsu-common|kikenbutsu-otsu6\/q\d+/));
      }
    }
  });
});
