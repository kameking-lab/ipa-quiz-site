import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { BIYOSHI_QUESTIONS } from "@/data/questions/biyoshi";
import otsu1Excerpt from "@/data/questions/kikenbutsu-otsu1/published-202606.json";
import otsu2Excerpt from "@/data/questions/kikenbutsu-otsu2/published-202606.json";
import otsu6Excerpt from "@/data/questions/kikenbutsu-otsu6/published-202606.json";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { filterQuestions, shuffleChoices } from "@/lib/questions/filter";
import { isAcceptedAnswer } from "@/lib/questions/answers";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { questionSourceEdition } from "@/lib/questions/source-label";
import holds from "@/reports/lq5-20261104/holds.json";
import type { ExamCode } from "@/lib/questions/types";

describe("LQ5 accepted packets in the public registries", () => {
  it("serves the 106 reviewed beauty originals and the two newly verified round 54 figures", async () => {
    const published = await getQuestionsForExam("biyoshi");
    const questions = published.filter(q => q.year === 2026);
    const additions = questions.filter(q => q.season === "second" && [50, 55].includes(q.qNumber));
    expect(questions.filter(q => !additions.includes(q))).toEqual(BIYOSHI_QUESTIONS);
    expect(filterQuestions(questions, { mode: "random", exam: "biyoshi" })).toHaveLength(108);
    expect(questions.filter(q => q.season === "first")).toHaveLength(53);
    expect(questions.filter(q => q.season === "second")).toHaveLength(55);
    expect(additions.map(q => [q.qNumber, q.answer, q.officialAnswerNumber])).toEqual([[50, "エ", "4"], [55, "ア", "1"]]);
    for (const q of additions) {
      expect(q.imageUrls).toHaveLength(1);
      const url = q.imageUrls![0];
      const png = readFileSync(resolve("public", "." + url));
      expect(q.figureDimensions?.[url]).toEqual({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) });
      expect(q.sourceAnswerUrl).toBe(q.sourcePdfUrl);
    }
    const beautyHolds = holds.filter(h => h.id.startsWith("biyoshi-"));
    expect(beautyHolds.map(h => h.id)).toEqual(["biyoshi-2026-first-gakka-q6", "biyoshi-2026-first-gakka-q48"]);
    for (const hold of beautyHolds) {
      expect(published.some(q => q.id === hold.id)).toBe(false);
    }
    expect(questionSourceEdition(questions[0])).toContain("第53回");
    expect(questionSourceEdition(questions.find(q => q.season === "second")!)).toContain("第54回");
    // Authored explanations use official numeric labels, including question 1's (2).
    for (const q of questions) expect(shuffleChoices(q)).toBe(q);
  });
  it.each([
    ["kikenbutsu-otsu1", otsu1Excerpt],
    ["kikenbutsu-otsu2", otsu2Excerpt],
    ["kikenbutsu-otsu6", otsu6Excerpt],
  ] as const)("%s keeps excerpt identity, five official keys and all accepted reasons", async (exam, expected) => {
    const qs = (await getQuestionsForExam(exam)).filter(q => q.year === 2026 && q.publicationVersion === "2026-06" && q.qNumber >= 26);
    expect(qs).toEqual(expected);
    expect(qs.map(q => q.qNumber)).toEqual(Array.from({length:10}, (_,i) => i+26));
    expect(filterQuestions(qs, {mode:"random", exam})).toHaveLength(10);
    const accepted = JSON.parse(readFileSync(resolve("data/questions",exam,"accepted-source.json"),"utf8"));
    const original = Array.isArray(accepted) ? accepted : accepted.questions;
    for (const [i, q] of qs.entries()) {
      expect(q.id).toBe(original[i].id);
      expect(q.explanation).toBe(original[i].explanation);
      expect(q.choiceExplanations).toEqual(original[i].choiceExplanations);
      expect(q.choices).toEqual(original[i].choices);
      expect(q.question).toBe(original[i].question);
      expect(q.year).toBe(2026); // Public edition routing year, not an invented exam year.
      expect(q.sourceExamYear).toBeNull();
      expect(q.sourceExamSession).toBeNull();
      expect(q.publicationVersion).toBe("2026-06");
      expect(q.season).toBe("published");
      expect(questionSourceEdition(q)).toContain("個別の出題年・回は非公表");
      expect(q.questionNotice).toContain("令和7年度以前");
      expect(Object.keys(q.choices!)).toEqual(["ア","イ","ウ","エ","オ"]);
      expect(choiceDisplayLabel(q.exam, q.answer as "ア")).toBe(q.officialAnswerNumber);
      expect(isAcceptedAnswer(q.answer, q.answer as string)).toBe(true);
      expect(q.sourcePdfUrl).toMatch(/^https:\/\/www\.shoubo-shiken\.or\.jp\//);
      for (const reason of Object.values(q.choiceExplanations!)) expect(reason!.length).toBeGreaterThan(15);
      for (const url of q.imageUrls ?? []) expect(readFileSync(resolve("public", "."+url)).length).toBeGreaterThan(1000);
    }
  });
  it("registers all four qualified pools", () => {
    for(const exam of ["biyoshi","kikenbutsu-otsu1","kikenbutsu-otsu2","kikenbutsu-otsu6"] as ExamCode[]) expect(getRegisteredExamCodes()).toContain(exam);
  });
});
