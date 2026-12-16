import { DENKEN3_NATIVE_PARTS } from "@/lib/denken3/native";
import { CHOICE_KEYS } from "@/lib/questions/answers";
import type { Question } from "@/lib/questions/types";

const SUBJECTS = {
  theory: { session: "riron", category: "理論" },
  power: { session: "denryoku", category: "電力" },
  machine: { session: "kikai", category: "機械" },
  law: { session: "houki", category: "法規" },
} as const;

export const DENKEN3_2021_2023_PRACTICE = DENKEN3_NATIVE_PARTS
  .filter(({ sitting }) => /^202[1-3]-/.test(sitting))
  .flatMap(paper => paper.questions.flatMap(source => {
    const { session, category } = SUBJECTS[source.subject];
    const season = source.sitting.endsWith("-upper") ? "first" : source.sitting.endsWith("-lower") ? "second" : "annual";
    const imageUrls = source.sourcePages.map(page => page.url);
    return source.slots.map((slot): Question => {
      const part = source.slots.length === 1 ? undefined : slot.slot === 1 ? "a" : "b";
      const bank = part
        ? source.choiceGroups[`(${part})`] ?? source.choiceGroups[`（${part}）`] ?? source.choiceGroups[part]
        : source.choiceGroups;
      if (!bank || typeof bank !== "object") throw new Error(`Missing answer bank: ${source.id}`);
      const choices = Object.fromEntries(CHOICE_KEYS.slice(0, 5).map((key, index) => {
        const value = bank[String(index + 1)];
        if (typeof value !== "string") throw new Error(`Missing answer choice: ${source.id}`);
        return [key, value];
      }));
      return {
        id: part ? `${source.id}-${part}` : source.id,
        exam: "denken3",
        session,
        year: source.year,
        season,
        examDate: source.examDate,
        qNumber: source.number,
        part,
        subject: source.subject,
        officialAnswerNumber: slot.officialAnswer,
        type: "multiple-choice",
        category,
        topicTags: [category, source.topic],
        difficulty: 3,
        question: [source.questionText, slot.prompt].filter(Boolean).join("\n\n"),
        choices,
        answer: CHOICE_KEYS[Number(slot.officialAnswer) - 1],
        explanation: slot.explanation,
        choiceExplanations: Object.fromEntries(CHOICE_KEYS.slice(0, 5).map((key, index) =>
          [key, slot.choiceExplanations[String(index + 1)]],
        )),
        explanationCoverage: "full",
        hasImage: true,
        imageUrls,
        imageAltTexts: source.sourcePages.map(page => `電験三種 ${source.year}年度 ${category} 問${source.number} 公式問題冊子 ${page.physicalPage}ページ`),
        questionNotice: source.alternateQuestionRule ?? undefined,
        sourcePdfUrl: source.sourcePdfUrl,
        sourceAnswerUrl: paper.sourceAnswerUrl,
        officialReferenceUrls: [paper.sourceIndexUrl],
        sourceAttribution: `出典：電気技術者試験センターの公式問題冊子・正答 ${source.year}年度 第三種電気主任技術者試験 ${category} 問${source.number}。解説は過去問AI作成。`,
        license: "ECEE-educational-reuse",
      };
    });
  }));
