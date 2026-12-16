import { describe, expect, it } from "vitest";
import { TAKKEN_2025_QUESTIONS } from "@/data/questions/takken/2025";
import { TAKKEN_2026_QUESTIONS } from "@/data/questions/takken/2026";
import { KANRI_EIYOSHI_QUESTIONS } from "@/data/questions/kanri-eiyoshi";
import eikenQuestions from "@/data/questions/eiken2/2026-session2.json";
import naganoQuestions from "@/data/questions/kyoin-nagano/release-papers.json";
import publicServicePapers from "@/data/questions/kokka-ippan-dai/additional-papers.json";
import academicVeterinaryQuestions from "@/data/questions/juishi/2023-academic-selected.json";
import firstClassAutoQuestions from "@/data/questions/jidosha-1-small-written/additional-papers.json";
import chassisQuestions from "@/data/questions/jidosha-2-chassis/additional-papers.json";
import motorcycleQuestions from "@/data/questions/jidosha-3-motorcycle/additional-papers.json";
import electricalAutoQuestions from "@/data/questions/jidosha-electrical/additional-papers.json";
import { isAcceptedAnswer } from "@/lib/questions/answers";
import { choiceDisplayLabel, formatQuestionAnswerForDisplay, questionChoiceLabels } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { shuffleChoices } from "@/lib/questions/filter";
import { practiceSessionCoverageLabel, practiceSessionLabel } from "@/lib/questions/practice-session";
import { questionSourceEdition, questionSourceExam } from "@/lib/questions/source-label";
import type { Question } from "@/lib/questions/types";
import { buildQuestionJsonLd } from "@/lib/seo/question-jsonld";

describe("printed choice labels", () => {
  const takken = TAKKEN_2025_QUESTIONS[0];

  it("uses the printed 1–5 labels in both 75th veterinary academic booklets", () => {
    const questions = academicVeterinaryQuestions as Question[];
    expect(new Set(questions.map(q => q.session))).toEqual(new Set(["mondai-a", "mondai-b"]));
    for (const question of questions) {
      expect(questionChoiceLabels(question), question.id)
        .toEqual({ ア: "1", イ: "2", ウ: "3", エ: "4", オ: "5" });
    }
  });

  it.each([
    ["一級小型（筆記）", firstClassAutoQuestions, 50],
    ["二級シャシ", chassisQuestions, 30],
    ["三級二輪", motorcycleQuestions, 30],
    ["電気装置", electricalAutoQuestions, 40],
  ] as const)("shows the printed numbers once in the March 2022 %s booklet", (_, paper, count) => {
    const questions = (paper as Question[]).filter(q => q.year === 2021 && q.season === "second");
    expect(questions).toHaveLength(count);
    for (const question of questions) {
      expect(questionChoiceLabels(question), question.id)
        .toEqual({ ア: "(1)", イ: "(2)", ウ: "(3)", エ: "(4)" });
      for (const text of Object.values(question.choices ?? {})) {
        expect(text, question.id).not.toMatch(/^\([1-4]\) /);
      }
    }
  });

  it("keeps the gate name out of the clues displayed before electrical question 6", () => {
    const q = electricalAutoQuestions.find(question => question.id === "jidosha-2021-second-electrical-q06")!;
    expect(q.topicTags).toEqual(["論理回路の図記号"]);
    expect(q.imageAltTexts).toHaveLength(1);
    expect(q.imageAltTexts?.[0]).not.toMatch(/OR|論理和/);
  });

  it("uses the verified booklet while keeping grades and saved choice keys", () => {
    expect(questionChoiceLabels(takken)).toEqual({ ア: "1", イ: "2", ウ: "3", エ: "4" });
    expect(takken.answer).toBe("ウ");
    expect(isAcceptedAnswer(takken.answer, "ウ")).toBe(true);
    expect(formatQuestionAnswerForDisplay(takken, "ウ")).toBe("3");
    expect(formatQuestionAnswerForDisplay(takken, "ア・ウ")).toBe("1・3");
    expect(shuffleChoices({ ...takken, officialAnswerNumber: undefined }).answer).toBe("ウ");
    expect(choiceDisplayLabel({ ...takken, sourcePdfUrl: "https://example.com/question.pdf" }, "ウ")).toBe("ウ");
  });

  it("preserves statement labels and collapses only an equivalent answer lead", () => {
    const q = TAKKEN_2025_QUESTIONS[2];
    expect(q.question).toContain("\nア　");
    expect(displayQuestionExplanation(q, q.explanation)).toContain("ア：心裡留保");
    expect(displayQuestionExplanation(q, "正解はウです。正解は3。選択肢ウの理由。記述ウも参照。")).toBe("正解は3です。選択肢3の理由。記述ウも参照。");
    expect(displayQuestionExplanation(q, "正解は3。理由です。", true)).toBe("理由です。");
    expect(displayQuestionExplanation(q, "正解は2。確認対象です。", true)).toBe("正解は2。確認対象です。");
  });

  it("keeps statement labels distinct from the verified choices on newly added papers", () => {
    const q35 = TAKKEN_2026_QUESTIONS.find(q => q.qNumber === 35)!;
    expect(q35.question).toMatch(/\n\s*ア/u);
    expect(questionChoiceLabels(q35)).toEqual({ ア: "1", イ: "2", ウ: "3", エ: "4" });
    expect(displayQuestionExplanation(q35, "選択肢アは記述アを含む。")).toBe("選択肢1は記述アを含む。");

    for (const year of [2022, 2023, 2024, 2025, 2026]) {
      for (const session of ["am", "pm"]) {
        const question = KANRI_EIYOSHI_QUESTIONS.find(q => q.year === year && q.session === session)!;
        expect(choiceDisplayLabel(question, "ア")).toBe("(1)");
      }
    }
  });

  it("reads the base official URL when a question links to a particular PDF page", () => {
    const q = eikenQuestions[0] as Question;
    expect(q.sourcePdfUrl).toContain("#page=");
    expect(choiceDisplayLabel(q, "エ")).toBe("4");
    expect(formatQuestionAnswerForDisplay(q, q.answer)).toBe("4");
  });

  it("matches the official labels on all 49 Nagano questions with at least 16 choices", () => {
    const questions = (naganoQuestions as Question[]).filter(q => Object.keys(q.choices ?? {}).length >= 16);
    expect(questions).toHaveLength(49);
    for (const question of questions) {
      const labels = Object.values(questionChoiceLabels(question));
      const printed = question.session === "senmon-ongaku" || question.session === "senmon-yougo"
        ? "アイウエオカキクケコサシスセソタチツテトナニヌネノ"
        : "abcdefghijklmnopqrstuvwxyz";
      expect(labels, question.id).toEqual([...printed.slice(0, labels.length)]);
      expect(formatQuestionAnswerForDisplay(question, question.answer), question.id).toBe(question.officialAnswerNumber);
    }
  });

  it.each([
    ["chu-gijutsu-21", "テ", "s", "調べる"],
    ["eiyou-35", "ノ", "y", "直前"],
  ] as const)("renders Nagano %s with the same choice symbol in the explanation and JSON-LD", (id, key, printed, answerText) => {
    const question = (naganoQuestions as Question[]).find(q => q.id === `kyoin-nagano-2026-annual-senmon-${id}`)!;
    expect(displayQuestionExplanation(question, `正答は${key}です。選択肢「${key}」が該当する。`))
      .toBe(`正答は${printed}です。選択肢「${printed}」が該当する。`);
    const jsonLd = buildQuestionJsonLd({
      question,
      pageUrlAbs: "https://kakomon-ai.jp/q/example",
      title: "長野県教員採用選考",
    });
    expect(jsonLd["@graph"][0]).toMatchObject({
      hasPart: { acceptedAnswer: { text: `${printed}: ${answerText}` } },
    });
  });

  it("does not apply a Nagano word bank's labels to the rest of its booklet", () => {
    const question = (naganoQuestions as Question[]).find(q => q.id === "kyoin-nagano-2026-annual-senmon-eiyou-46")!;
    expect(choiceDisplayLabel(question, "ア")).toBe("1");
  });

  it.each([
    { number: 6, thirdChoice: "イ、エ", label: "3", explanationKey: "ア", statementExplanation: "イは妥当です" },
    { number: 7, thirdChoice: "ア、イ", label: "4", explanationKey: "ウ", statementExplanation: "イは妥当ですが、アは" },
  ] as const)("keeps numeric choices distinct from kana statements in 2024 forestry question $number", ({ number, thirdChoice, label, explanationKey, statementExplanation }) => {
    const q = (publicServicePapers as Question[]).find(q =>
      q.year === 2024 && q.session === "senmon-ringaku" && q.qNumber === number,
    )!;
    expect(questionChoiceLabels(q)).toEqual({ ア: "1", イ: "2", ウ: "3", エ: "4", オ: "5" });
    expect(q.choices?.["ウ"]).toBe(thirdChoice);
    expect(formatQuestionAnswerForDisplay(q, q.answer)).toBe(label);
    expect(displayQuestionExplanation(q, q.choiceExplanations?.[explanationKey])).toContain(statementExplanation);
  });
});

describe("official edition and subject headings", () => {
  it("labels separate official booklets even when they share one session key", () => {
    const questions = [
      { exam: "kounin", session: "gakka", sourcePdfUrl: "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_05.pdf" },
      { exam: "kounin", session: "gakka", sourcePdfUrl: "https://www.mext.go.jp/content/20260326-mxt_syogai02-mext_000044185_08.pdf" },
    ] as const;
    expect(practiceSessionCoverageLabel(questions)).toBe("数学・化学基礎");
    expect(practiceSessionLabel("theory", "kounin")).toBe("物理基礎");
    expect(practiceSessionLabel("practical", "toukei1")).toBe("統計応用（記述式）");
    expect(questionSourceExam({ exam: "suken", session: "am1", year: 2024, season: "published" })).toContain("数学");
    expect(questionSourceEdition({ exam: "kyotsu-joho1", year: 2026, season: "first", sourcePdfUrl: "" })).toBe("令和8年度 本試験");
    expect(questionSourceEdition({ exam: "kyotsu-joho1", year: 2026, season: "second", sourcePdfUrl: "" })).toBe("令和8年度 追・再試験");
  });
});
