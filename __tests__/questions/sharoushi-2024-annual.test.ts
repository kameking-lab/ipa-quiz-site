import { describe, expect, it } from "vitest";

import sources from "@/data/qualification-staging/sharoushi/2024-annual-sources.json";
import { SHAROUSHI_QUESTIONS } from "@/data/questions/sharoushi";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { getChoiceKeys, isAcceptedAnswer, requiredSelectionCount } from "@/lib/questions/answers";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

const paper = SHAROUSHI_QUESTIONS.filter(question => question.year === 2024 && question.season === "annual");
const byId = new Map(paper.map(question => [question.id, question]));

describe("第56回（令和6年度）社会保険労務士試験の択一式", () => {
  it("7科目各10問・計70問を、科目ごとに問1〜10で収録する", () => {
    expect(paper).toHaveLength(70);
    expect(byId.size).toBe(70);
    expect(sources.selectedQuestions).toHaveLength(60);
    expect(EXAM_CONFIGS.sharoushi.sessions).toHaveLength(7);
    for (const { session, expectedQuestions } of EXAM_CONFIGS.sharoushi.sessions) {
      expect(expectedQuestions).toBe(10);
      expect(paper.filter(question => question.session === session).map(question => question.qNumber))
        .toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    }
  });

  it.each(sources.selectedQuestions)("$id は公式正答・出典ページ・全5肢の解説がある", source => {
    const question = byId.get(source.id)!;
    expect(question.session).toBe(source.session);
    expect(question.qNumber).toBe(source.qNumber);
    expect(question.sourcePdfUrl).toBe(`${sources.questionSource.url}#page=${source.pdfPage}`);
    expect(question.sourceAnswerUrl).toBe(sources.answerSource.url);
    expect(question.lawReferenceDate).toBe(sources.lawReferenceDate);
    expect(question.officialAnswerNumber).toBe(source.officialAnswerNumber);
    const letters = getChoiceKeys(question.choices).filter(key => isAcceptedAnswer(question.answer, key))
      .map(key => choiceDisplayLabel("sharoushi", key)).join("/");
    expect(letters).toBe(source.officialAnswerNumber);
    expect(Object.keys(question.choices ?? {})).toEqual(["ア", "イ", "ウ", "エ", "オ"]);
    expect(Object.keys(question.choiceExplanations ?? {})).toEqual(["ア", "イ", "ウ", "エ", "オ"]);
    expect(isPracticeReadyQuestion(question)).toBe(true);
  });

  it("労災保険法の問6はCまたはDを単独で選ぶと正解になる", () => {
    const question = byId.get("sharoushi-2024-annual-rousai-q6")!;
    expect(question.answer).toEqual(["ウ", "エ"]);
    expect(requiredSelectionCount(question)).toBe(1);
    expect(isAcceptedAnswer(question.answer, "ウ")).toBe(true);
    expect(isAcceptedAnswer(question.answer, "エ")).toBe(true);
    expect(isAcceptedAnswer(question.answer, "オ")).toBe(false);
    expect(question.officialReferenceUrls).toContain(sources.scoringNoticeSource.url);
  });
});
