import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

import { QUESTIONS_BY_EXAM } from "@/data/questions";
import legacy from "@/data/questions/sharoushi/2023-annual.json";
import sources from "@/data/questions/sharoushi/2023-annual-sources.json";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { getChoiceKeys } from "@/lib/questions/answers";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { questionPagePath } from "@/lib/seo/question-url";
import { loadArchiveEvidence, verifiedArchiveSource } from "../../scripts/lib/question-archive-evidence";

const paper = (QUESTIONS_BY_EXAM.sharoushi ?? []).filter(question => question.year === 2023 && question.season === "annual");
const byId = new Map(paper.map(question => [question.id, question]));

describe("第55回（令和5年度）社会保険労務士試験の択一式", () => {
  it("既存の労基・安衛10問を重複させず、どちらのローダーでも全7科目70問を収録する", async () => {
    expect(paper).toHaveLength(70);
    expect(byId.size).toBe(70);
    expect(sources.selectedQuestions).toHaveLength(60);
    expect(EXAM_CONFIGS.sharoushi.sessions).toHaveLength(7);
    for (const { session, expectedQuestions } of EXAM_CONFIGS.sharoushi.sessions) {
      expect(expectedQuestions).toBe(10);
      expect(paper.filter(question => question.session === session).map(question => question.qNumber).toSorted((a, b) => a - b))
        .toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    }
    expect(paper.filter(question => question.session === "gakka")).toEqual(legacy);
    const lazy = await getQuestionsForExam("sharoushi");
    expect(lazy.filter(question => question.year === 2023 && question.season === "annual").map(question => question.id).toSorted())
      .toEqual([...byId.keys()].toSorted());
  });

  it.each(sources.selectedQuestions)("$id の原文・正答・出典・解説を保持する", source => {
    const question = byId.get(source.id)!;
    expect(questionPagePath(question)).toBe(`/q/sharoushi/2023-annual/${source.session}/q${source.qNumber}`);
    expect(question.sourcePdfUrl).toBe(`${sources.questionSource.url}#page=${source.pdfPage}`);
    expect(question.sourceAnswerUrl).toBe(sources.answerSource.url);
    expect(question.lawReferenceDate).toBe("2023-04-14");
    expect(question.officialAnswerNumber).toBe(source.officialAnswerNumber);
    const selected = getChoiceKeys(question.choices).filter(key => key === question.answer);
    expect(selected.map(key => choiceDisplayLabel("sharoushi", key))).toEqual([source.officialAnswerNumber]);
    expect(Object.keys(question.choices ?? {})).toEqual(["ア", "イ", "ウ", "エ", "オ"]);
    expect(Object.keys(question.choiceExplanations ?? {})).toEqual(["ア", "イ", "ウ", "エ", "オ"]);
    const text = (question.question + Object.values(question.choices ?? {}).join("")).normalize("NFKC").replace(/\s/g, "");
    expect(createHash("sha256").update(text).digest("hex")).toBe(source.normalizedTextSha256);
    expect(isPracticeReadyQuestion(question)).toBe(true);
  });

  it("出典台帳に一致するアーカイブだけを品質ゲートで認める", () => {
    const evidence = loadArchiveEvidence(process.cwd());
    const question = byId.get(sources.selectedQuestions[0].id)!;
    expect(verifiedArchiveSource(question, evidence)).toBe(true);
    expect(verifiedArchiveSource({ ...question, sourcePdfUrl: question.sourcePdfUrl.replace(/#page=\d+$/, "#page=3") }, evidence)).toBe(false);
    expect(verifiedArchiveSource({ ...question, question: `${question.question}追記` }, evidence)).toBe(false);
    expect(verifiedArchiveSource({ ...question, answer: "ア" }, evidence)).toBe(false);
  });
});
