import type { Question } from "@/lib/questions/types";
import { KISHO_PRIVATE_QUESTIONS } from "@/lib/kisho-private";
import { KishoCandidateSchema } from "./schema";
import publicAssets from "./public-assets.json";
import { correctRound66Question } from "./round-66-corrections";

/** Candidate namespace until the release owner wires the public exam registry. */
export type KishoQuestion = Omit<Question, "exam" | "license"> & {
  exam: "kisho";
  license: "JMBSC-permission-required";
};

/** Accepted originals and explanations, including the accepted Q04 overlay.
 * Image and practical-field bindings live in KISHO_SOURCE_MANIFEST; raw local
 * imageUrls are historical provenance and must not be served by a public route.
 */
export { KISHO_CURRENT_SOURCE_URLS } from "@/lib/kisho-source-urls";
import { KISHO_CURRENT_SOURCE_URLS } from "@/lib/kisho-source-urls";

// Current official download locators. Historical manuscript acceptance is kept
// separate from latest-edition equality; see the source checks in the receipt.
export const KISHO_CANDIDATES: readonly KishoQuestion[] = KISHO_PRIVATE_QUESTIONS.map(({ raw, source }) => KishoCandidateSchema.parse({
  ...correctRound66Question(raw),
  sourcePdfUrl: KISHO_CURRENT_SOURCE_URLS[source.round],
  sourceAnswerUrl: KISHO_CURRENT_SOURCE_URLS[source.round],
}));
export const KISHO_ACADEMIC_CANDIDATES = KISHO_CANDIDATES.filter(q => q.type === "multiple-choice");
export const KISHO_PRACTICAL_CANDIDATES = KISHO_PRIVATE_QUESTIONS.filter(q => q.raw.type === "descriptive");

const round66Figures: Partial<Record<string, { file: string; alt: string }[]>> = {
  "kisho-66-ippan-q03": [{ file: "ippan-q03.png", alt: "定積容器Aと可動ピストン付き容器Bの熱交換前後" }],
  "kisho-66-ippan-q06": [{ file: "ippan-q06.png", alt: "地点A・B・Cの緯度と周囲4点で観測された水平風" }],
  "kisho-66-ippan-q07": [{ file: "ippan-q07.png", alt: "場Aと場Bの風ベクトル、等温線、水平風の式" }],
  "kisho-66-senmon-q07": [
    { file: "senmon-q07-visible.png", alt: "領域A〜Dを示した可視衛星画像" },
    { file: "senmon-q07-infrared.png", alt: "領域A〜Dを示した赤外衛星画像" },
    { file: "senmon-q07-water-vapor.png", alt: "領域A〜Dを示した水蒸気衛星画像" },
  ],
  "kisho-66-senmon-q08": [{ file: "senmon-q08.png", alt: "3日分の500 hPa天気図と順不同の850 hPa天気図、凡例付き" }],
  "kisho-66-senmon-q15": [{ file: "senmon-q15.png", alt: "500 hPa高度と平年偏差の図A、降水量の平年偏差の図B" }],
};

/** Public delivery is an explicit projection; never expose historical local paths. */
export const KISHO_QUESTIONS: Question[] = KISHO_ACADEMIC_CANDIDATES.map(q => {
  const source = KISHO_PRIVATE_QUESTIONS.find(item => item.raw.id === q.id)!.source;
  const pageIds = source.round === 66 ? [] : [...new Set([...source.questionPages, ...source.figurePages].map(p => p.assetId))];
  const figures = round66Figures[q.id];
  const imageUrls = figures?.map(figure => `/images/kisho/r66/figures/${figure.file}`)
    ?? pageIds.map(id => publicAssets.find(a => a.assetId === id)!.url);
  const imageAltTexts = figures?.map(figure => figure.alt)
    ?? pageIds.map(() => `気象予報士 ${q.session === "ippan" ? "学科一般" : "学科専門"} 問${q.qNumber}の原典問題・図表`);
  return {
    id: q.id, exam: "kisho", session: q.session, year: q.year, season: q.season,
    qNumber: q.qNumber, type: "multiple-choice", category: q.category, topicTags: q.topicTags,
    difficulty: q.difficulty, question: q.question, choices: q.choices,
    answer: q.answer, explanation: q.explanation, choiceExplanations: q.choiceExplanations,
    officialAnswerNumber: q.officialAnswerNumber, explanationCoverage: "full", needsReview: false,
    hasImage: imageUrls.length > 0,
    ...(imageUrls.length > 0 ? { imageUrls, imageAltTexts } : {}),
    sourcePdfUrl: q.sourcePdfUrl, sourceAnswerUrl: q.sourceAnswerUrl,
    sourceAttribution: `${q.sourceAttribution}。画像化・表記整理。解説は過去問AIの独自作成。`, license: "JMBSC-permission-required",
  };
});
