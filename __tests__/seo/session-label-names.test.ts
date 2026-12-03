import { describe, expect, it } from "vitest";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { sessionLabel } from "@/lib/seo/question-jsonld";
import { questionHeading, questionTitle } from "@/lib/seo/question-meta";
import type { Question } from "@/lib/questions/types";

describe("科目名の表示", () => {
  it("題名・見出しに内部の科目コードを出さない", () => {
    const raw = Object.values(EXAM_CONFIGS).flatMap(config => config.sessions
      .map(item => [config.code, item.session, sessionLabel(item.session, config.code)] as const)
      .filter(([, session, label]) => label === session || /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(label)));
    expect(raw).toEqual([]);
  });
  it("医師国家試験は問題の記号で表示する", () => {
    expect(sessionLabel("mondai-f", "ishi")).toBe("問題F");
    const question: Question = {
      id: "ishi-2026-annual-mondai-f-q1",
      exam: "ishi",
      year: 2026,
      season: "annual",
      session: "mondai-f",
      qNumber: 1,
      type: "multiple-choice",
      question: "成人の安静時脈拍を測る部位はどれか。",
      choices: { ア: "橈骨動脈" },
      answer: "ア",
      explanation: "",
      category: "診察",
      topicTags: [],
      difficulty: 1,
      hasImage: false,
      sourcePdfUrl: "https://www.mhlw.go.jp/",
      license: "MHLW-attributed",
    };
    expect(questionHeading(question)).toContain("問題F");
    expect(questionTitle(question)).toContain("問題F");
  });
});
