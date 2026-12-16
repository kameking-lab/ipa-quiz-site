import { getNativeQuestionSource, NATIVE_QUESTIONS, normalizeNativeChoiceLabel } from "@/lib/denken2/native";
import { CHOICE_KEYS } from "@/lib/questions/answers";
import type { Question, QuestionPart } from "@/lib/questions/types";

const SUBJECTS = {
  theory: { session: "riron", category: "理論" },
  power: { session: "denryoku", category: "電力" },
  machine: { session: "kikai", category: "機械" },
  law: { session: "houki", category: "法規" },
} as const;
const PARTS = ["1", "2", "3", "4", "5"] as const satisfies readonly QuestionPart[];

export const DENKEN2_2025_PRIMARY_PRACTICE = NATIVE_QUESTIONS.filter(q => q.year === 2025)
  .flatMap(source => {
    const { session, category } = SUBJECTS[source.subject];
    const references = getNativeQuestionSource(source.year, source.subject);
    if (!references) throw new Error(`Missing official paper: ${source.id}`);
    const imageUrls = source.sourcePages.map(page => page.url);
    return source.slots.map((slot): Question => {
      if (!("officialAnswer" in slot)) throw new Error(`Invalid 2025 answer: ${source.id}`);
      const part = PARTS[slot.slot - 1];
      const separateBank = source.choiceGroups[part];
      const bank = Object.entries(typeof separateBank === "object" ? separateBank : source.choiceGroups);
      const choices = bank.map(([label, value], index) => {
        if (typeof value !== "string") throw new Error(`Invalid 2025 choice: ${source.id} (${part})`);
        return { key: CHOICE_KEYS[index], label: normalizeNativeChoiceLabel(label), value };
      });
      const answer = choices.find(choice => choice.label === normalizeNativeChoiceLabel(slot.officialAnswer));
      if (!answer) throw new Error(`Missing 2025 answer: ${source.id} (${part})`);
      const choiceExplanations = Object.fromEntries(choices.map(({ key, label, value }) => {
        if (key === answer.key) return [key, slot.explanation];
        const otherSlot = typeof separateBank !== "object" && source.slots.find(other =>
          other.slot !== slot.slot && "officialAnswer" in other && normalizeNativeChoiceLabel(other.officialAnswer) === label,
        );
        return [key, otherSlot
          ? `「${value}」は空欄(${otherSlot.slot})に入ります。${otherSlot.explanation}`
          : `空欄(${part})には「${answer.value}」が入ります。「${value}」と区別する根拠は次のとおりです。${slot.derivation || slot.explanation}`];
      }));
      return {
        id: `${source.id}-${part}`,
        exam: "denken2",
        session,
        year: source.year,
        season: source.season,
        examDate: source.examDate,
        qNumber: source.number,
        part,
        subject: source.subject,
        officialAnswerNumber: answer.label,
        officialChoiceLabels: Object.fromEntries(choices.map(({ key, label }) => [key, `(${label})`])),
        type: "multiple-choice",
        category,
        topicTags: [category, source.topic],
        difficulty: 3,
        question: `${source.questionText}\n\n空欄(${part})に当てはまるものを選べ。`,
        choices: Object.fromEntries(choices.map(({ key, value }) => [key, value])),
        answer: answer.key,
        explanation: slot.explanation,
        choiceExplanations,
        explanationCoverage: "full",
        hasImage: true,
        imageUrls,
        imageAltTexts: source.sourcePages.map(page => `電験二種 ${source.year}年度 ${category} 問${source.number} 公式問題冊子 ${page.physicalPage}ページ`),
        questionNotice: source.alternateQuestionRule ?? undefined,
        sourcePdfUrl: source.sourcePdfUrl,
        sourceAnswerUrl: references.sourceAnswerUrl,
        officialReferenceUrls: [references.sourceIndexUrl],
        sourceAttribution: `出典：電気技術者試験センター「令和7年度第二種電気主任技術者一次試験」${category} 問${source.number}。演習用に解答欄を分割。解説は過去問AI作成。`,
        license: "ECEE-educational-reuse",
      };
    });
  });
