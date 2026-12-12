import type { ChoiceKey, Question, Season } from "@/lib/questions/types";
import octoberNotes from "./2025-october-notes.json";
import source2025Required from "./2025-october-batch-01-05.json";
import source2025 from "./2025-october-batch-06-10.json";
import source2025b from "./2025-october-batch-11-16.json";
import source2025c from "./2025-october-batch-17-20.json";
import source2025d from "./2025-october-batch-21-24.json";
import source2025e from "./2025-october-batch-25-28.json";
import source2025f from "./2025-october-batch-29-32.json";
import source2025g from "./2025-october-batch-33-35.json";
import source2025h from "./2025-october-batch-36.json";
import source2025i from "./2025-october-batch-37-39.json";
import source2025j from "./2025-october-batch-40-43.json";
import source2025k from "./2025-october-batch-44-47.json";
import source2025l from "./2025-october-batch-48-49.json";
import source2025m from "./2025-october-batch-50-51.json";
import source2025n from "./2025-october-batch-52-58.json";
import source2025o from "./2025-october-batch-59-66.json";
import source2026 from "./2026-early.json";
import source2026Late from "./2026-late.json";

// 2025年の照合済み原本は解説を含めてハッシュ検証するため、補足は別に管理する。
const notes2025: Readonly<Record<number, string>> = octoberNotes;

const keys: readonly ChoiceKey[] = ["ア", "イ", "ウ", "エ"];

type Civil2SourceItem = {
  number: number;
  pdfPage: number;
  category: string;
  topic: string;
  officialAnswerNumber: number;
  question: string;
  choices: string[];
  explanation: string;
  choiceExplanations: string[];
  imageUrl?: string;
  imageAltText?: string;
  isCalculation?: boolean;
  officialReferenceUrls?: string[];
};

type Civil2Source = {
  year: number;
  season: Season;
  questionUrl: string;
  answerUrl: string;
  questions: Civil2SourceItem[];
};

function toQuestions(source: Civil2Source): Question[] {
  return source.questions.map((item) => {
    const note = source.year === 2025 ? notes2025[item.number] : undefined;
    const answer = keys[item.officialAnswerNumber - 1];
    if (!answer || item.choices.length !== 4 || item.choiceExplanations.length !== 4) {
      throw new Error(`Invalid civil2 ${source.year}-${source.season} source record No.${item.number}`);
    }

    const edition = source.year === 2026
      ? `令和8年度2級土木施工管理技術検定 第一次検定（${source.season === "late" ? "後期" : "前期"}・土木）`
      : "令和7年度2級土木施工管理技術検定 第一次検定（10月実施・土木）";

    return {
      id: `civil2-${source.year}-${source.season}-gakka-q${item.number}`,
      exam: "civil2",
      session: "gakka",
      year: source.year,
      season: source.season,
      qNumber: item.number,
      type: "multiple-choice",
      category: item.category,
      topicTags: [item.topic],
      difficulty: 2,
      question: item.question,
      choices: Object.fromEntries(keys.map((key, index) => [key, item.choices[index]])),
      answer,
      officialAnswerNumber: String(item.officialAnswerNumber),
      explanation: note ? `${item.explanation}\n\n${note}` : item.explanation,
      choiceExplanations: Object.fromEntries(keys.map((key, index) => [key, item.choiceExplanations[index]])),
      explanationCoverage: "full",
      hasImage: Boolean(item.imageUrl),
      imageUrls: item.imageUrl ? [item.imageUrl] : undefined,
      imageAltTexts: item.imageAltText ? [item.imageAltText] : undefined,
      isCalculation: item.isCalculation,
      sourcePdfUrl: source.questionUrl,
      sourceAnswerUrl: source.answerUrl,
      sourceAttribution: `出典：一般財団法人全国建設研修センター ${edition}No.${item.number}。ルビ・改行・空白を整理し、原本の数字選択肢をア・イ・ウ・エに変換。解説は本サイト作成。`,
      officialReferenceUrls: item.officialReferenceUrls ?? [],
      license: "JCTC-authorized-reuse",
      lastUpdated: source.season === "late" ? "2026-11-17" : "2026-09-26",
    };
  });
}

/** 令和8年度後期・前期、令和7年度10月実施の各全66問。 */
export const CIVIL2_2026_LATE_QUESTIONS = toQuestions(source2026Late as Civil2Source);
export const CIVIL2_2026_QUESTIONS = toQuestions(source2026 as Civil2Source);
export const CIVIL2_2025_QUESTIONS = [
  ...toQuestions(source2025Required as Civil2Source),
  ...toQuestions(source2025 as Civil2Source),
  ...toQuestions(source2025b as Civil2Source),
  ...toQuestions(source2025c as Civil2Source),
  ...toQuestions(source2025d as Civil2Source),
  ...toQuestions(source2025e as Civil2Source),
  ...toQuestions(source2025f as Civil2Source),
  ...toQuestions(source2025g as Civil2Source),
  ...toQuestions(source2025h as Civil2Source),
  ...toQuestions(source2025i as Civil2Source),
  ...toQuestions(source2025j as Civil2Source),
  ...toQuestions(source2025k as Civil2Source),
  ...toQuestions(source2025l as Civil2Source),
  ...toQuestions(source2025m as Civil2Source),
  ...toQuestions(source2025n as Civil2Source),
  ...toQuestions(source2025o as Civil2Source),
];
export const CIVIL2_QUESTIONS: Question[] = [...CIVIL2_2026_LATE_QUESTIONS, ...CIVIL2_2026_QUESTIONS, ...CIVIL2_2025_QUESTIONS];
