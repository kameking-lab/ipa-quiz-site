import type { ChoiceKey, Question, QuestionPart } from "@/lib/questions/types";
import { NATIVE_2026, type NativeQuestion } from "@/lib/denken2/native";
import explanations from "./2026-primary-explanations.json";

const PARTS = ["1", "2", "3", "4", "5"] as const;
const CHOICE_KEYS = ["ア", "イ", "ウ", "エ", "オ", "カ", "キ", "ク", "ケ", "コ", "サ", "シ", "ス", "セ", "ソ"] as const;
const SOURCE_LABELS = ["イ", "ロ", "ハ", "ニ", "ホ", "ヘ", "ト", "チ", "リ", "ヌ", "ル", "ヲ", "ワ", "カ", "ヨ"] as const;
const ALTERNATE_RULE = "問7及び問8は選択問題であり，問7又は問8のどちらかを選んで解答すること。両方解答すると採点されません。";

type Explanations = { slots: string[]; distractors: Record<string, string> };
type Candidate = { key: ChoiceKey; label: string; text: string; correctPart?: number };

function practiceQuestion(
  source: NativeQuestion,
  part: QuestionPart,
  prompt: string,
  bank: Candidate[],
  notes: Explanations,
): Question {
  const theory = source.subject === "theory";
  const session = theory ? "riron" : "kikai";
  const category = theory ? "理論" : "機械";
  const section = source.number <= 4 ? "A" : "B";
  const imageUrls = theory || source.number === 4
    ? [`/images/denken2/2026-practice/${session}-q${source.number}.png`]
    : [];
  const selected = bank.filter(candidate => candidate.correctPart === Number(part));
  const explanation = notes.slots[Number(part) - 1];
  const choiceExplanations = Object.fromEntries(bank.map(({ key, label, text, correctPart }) => {
    const reason = correctPart === undefined
      ? notes.distractors[label]
      : correctPart === Number(part)
        ? explanation
        : `(${correctPart})に対応します。${notes.slots[correctPart - 1]}`;
    if (!reason) throw new Error(`Denken2 explanation missing: ${source.id} (${part}) ${label}`);
    return [key, `「${text}」。${reason}`];
  }));
  if (!selected.length || !explanation) throw new Error(`Denken2 official answer missing: ${source.id} (${part})`);

  return {
    id: `denken2-2026-${source.subject}-q${String(source.number).padStart(2, "0")}-${part}`,
    exam: "denken2",
    session,
    year: 2026,
    season: "primary",
    fiscalYear: 2026,
    examDate: NATIVE_2026.examDate,
    subject: source.subject,
    qNumber: source.number,
    part,
    officialAnswerNumber: selected.map(({ label }) => label).join(" / "),
    type: "multiple-choice",
    category,
    topicTags: [category, source.topic],
    difficulty: 3,
    question: prompt,
    choices: Object.fromEntries(bank.map(({ key, text }) => [key, text])),
    answer: selected.length === 1 ? selected[0].key : selected.map(({ key }) => key),
    ...(selected.length === 2 ? { requiredSelections: 2 } : {}),
    explanation,
    choiceExplanations,
    explanationCoverage: "full",
    hasImage: imageUrls.length > 0,
    ...(imageUrls.length ? {
      imageUrls,
      imageAltTexts: [source.figures.join(" ")],
    } : {}),
    sourcePdfUrl: source.sourcePdfUrl,
    sourceAnswerUrl: NATIVE_2026.sourceAnswerUrl,
    officialReferenceUrls: [NATIVE_2026.sourceIndexUrl],
    sourceAttribution: `出典：令和8年度第二種電気主任技術者一次試験${category}科目${section}問題問${source.number}(${part})。学習用に解答欄を分割し、表・数式・図を整形（改変あり）。解説は過去問AIの独自作成。`,
    license: "ECEE-educational-reuse",
    lastUpdated: "2026-12-02",
    ...(source.alternateQuestionRule ? { questionNotice: ALTERNATE_RULE } : {}),
  };
}

/** 機械問7だけは、定義と単位の2つの解答群から1つずつ選ぶ。 */
function photometryQuestions(source: NativeQuestion, notes: Explanations): Question[] {
  const groups = source.choiceGroups as Record<string, Record<string, string>>;
  const quantities = groups["A（測光量）"];
  const definitions = groups["B（定義）"];
  const units = groups["C（単位）"];
  const pairs = source.slots.map(slot => {
    if (!("officialDefinition" in slot)) throw new Error(`Denken2 photometry answer missing: ${slot.slot}`);
    return slot;
  });
  const bank = [
    ...Object.entries(definitions).map(([originalLabel, text]) => {
      const label = originalLabel.normalize("NFKC");
      return { label: `B${label}`, text: `B${label} ${text}`, correctPart: pairs.find(slot => `(${slot.officialDefinition})` === label)?.slot };
    }),
    ...Object.entries(units).map(([label, text]) => ({
      label: `C${label}`, text: `C${label} ${text.replace("/m2", "/m²")}`, correctPart: pairs.find(slot => `(${slot.officialUnit})` === label)?.slot,
    })),
  ].map((candidate, index) => ({ ...candidate, key: CHOICE_KEYS[index] }));
  const table = ["| A欄 | 測光量 |", "| --- | --- |", ...Object.entries(quantities).map(([number, quantity]) => `| ${number} | ${quantity} |`)].join("\n");

  return PARTS.map(part => practiceQuestion(source, part,
    `${source.questionText}\n\n${table}\n\n(${part})「${quantities[`(${part})`]}」に当てはまる定義をB欄から、単位をC欄からそれぞれ1つ選べ。`,
    bank, notes));
}

export const DENKEN2_2026_PRIMARY_PRACTICE = NATIVE_2026.questions.flatMap(source => {
  const key = `${source.subject}-q${String(source.number).padStart(2, "0")}` as keyof typeof explanations;
  const notes = explanations[key];
  if (source.subject === "machine" && source.number === 7) return photometryQuestions(source, notes);

  const group = source.choiceGroups as Record<string, string>;
  const bank = SOURCE_LABELS.map((label, index) => ({
    key: CHOICE_KEYS[index],
    label,
    text: group[label],
    correctPart: source.slots.find(slot => "officialAnswer" in slot && slot.officialAnswer === label)?.slot,
  }));
  const prompt = source.questionText
    .split("\n")
    .filter(line => !/^(?:（図[：:]|図[12][：:]|（選択問題：)/u.test(line))
    .join("\n")
    .replace(/文中の(?:[ 　]+(?=に)|[ 　]*[［\[][ 　]*[\]］](?:\(0\))?[ 　]*)/u, "文中の［　］")
    .replace(/\[\(([1-5])\)\]|\(([1-5])\)/gu, (_, bracketed: string, plain: string) => `［(${bracketed ?? plain})］`);

  return PARTS.map(part => practiceQuestion(source, part, `${prompt}\n\n空欄(${part})に当てはまる最も適切なものを解答群の中から選べ。`, bank, notes));
});
