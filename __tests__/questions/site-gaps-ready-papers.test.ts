import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { isPracticeReadyQuestion, shuffleChoices } from "@/lib/questions/filter";
import { detectAnswerDispute } from "@/lib/questions/explanation-consistency";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/import-sources.json";

const ids = new Set(sources.map(source => source.id));
const files = [
  "shohi-sodan/additional-papers.json", "dekyo-charge-2/site-gaps-2026-second.json",
  "yogashi1/2024-late.json", "kyoin-hiroshima/release-papers.json",
  "kyoin-kobe/release-papers.json", "toeic-lr-sample/2026-sample.json",
];
const questions = files.flatMap(file => JSON.parse(readFileSync(join(process.cwd(), "data/questions", file), "utf8")) as Question[])
  .filter(q => ids.has(q.id));
const imageExists = (url: string) => existsSync(join(process.cwd(), "public", url));

describe("papers added from the site-gap ledger", () => {
  it("contains all 306 added questions, with the intended paper boundaries", () => {
    expect(questions).toHaveLength(306);
    expect(new Set(questions.map(q => q.id)).size).toBe(306);
    for (const [exam, count] of [["shohi-sodan",160], ["dekyo-charge-2",62], ["yogashi1",50],
      ["kyoin-hiroshima",2], ["kyoin-kobe",2], ["toeic-lr-sample",30]] as const) {
      expect(questions.filter(q => q.exam === exam), exam).toHaveLength(count);
    }
  });

  it("preserves mixed printed labels without changing their grading or shuffling them", () => {
    for (const q of questions) {
      expect(q.officialChoiceLabels?.[q.answer as keyof NonNullable<Question["choices"]>], q.id).toBe(String(q.officialAnswerNumber));
      for (const [key, label] of Object.entries(q.officialChoiceLabels ?? {})) {
        expect(choiceDisplayLabel(q, key as keyof NonNullable<Question["choices"]>), q.id).toBe(label);
      }
      expect(shuffleChoices(q), q.id).toBe(q);
    }
    const first = questions.find(q => q.id === "shohi-sodan-2026-annual-gakka-q1-1")!;
    expect(choiceDisplayLabel(first, "ア")).toBe("○");
    expect(first.officialAnswerNumber).toBe("×");
    const grammar = questions.find(q => q.id === "toeic-lr-sample-2026-q101")!;
    expect(choiceDisplayLabel(grammar, "エ")).toBe("D");
    expect(grammar.officialAnswerNumber).toBe("D");
    expect(grammar.choices?.エ).toBe("complicated");
    const mixed = questions.find(q => Object.values(q.officialChoiceLabels ?? {}).join(",") === "○,ア,イ")!;
    expect(displayQuestionExplanation(mixed, "選択肢アと選択肢イを確認します。")).toBe("選択肢アと選択肢イを確認します。");
    expect(questions.find(q => q.id === "dekyo-charge-2-2026-second-gakka-q1")?.officialQuestionLabel).toBe("1（ア）");
  });

  it("renders every required figure and passes the existing question-quality rules", () => {
    const failures = questions.flatMap(q => [
      ...checkQuestionQuality(q, imageExists).map(issue => `${q.id}: ${issue.rule}: ${issue.message}`),
      ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
      ...(detectAnswerDispute(q) ? [`${q.id}: disputes official answer`] : []),
    ]);
    expect(failures).toEqual([]);
  });

  it("labels the TOEIC paper as official samples rather than a full exam", () => {
    for (const q of questions.filter(q => q.exam === "toeic-lr-sample")) {
      expect(q.questionNotice).toContain("公式サンプル");
      expect(q.questionNotice).toContain("本試験の全問題ではありません");
    }
  });
});
