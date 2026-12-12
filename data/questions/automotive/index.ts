import type { Difficulty, Question, Season } from "@/lib/questions/types";
import reviewed from "./reviewed.json";
import editorialExplanations from "./editorial-explanations.json";
import sourceFigureCorrections from "./source-figure-corrections.json";
import sourceTranscriptionCorrections from "./source-transcription-corrections.json";
import assets from "./assets.json";
import qualifications from "./qualifications.json";
import priorSittings from "./prior-sittings.json";
import priorAssets from "./prior-assets.json";

export type AutomotiveExamCode =
  | "jidosha-1-small-written" | "jidosha-2-gasoline" | "jidosha-2-diesel"
  | "jidosha-2-chassis" | "jidosha-2-motorcycle" | "jidosha-3-chassis"
  | "jidosha-3-gasoline" | "jidosha-3-diesel" | "jidosha-3-motorcycle"
  | "jidosha-body" | "jidosha-electrical";

export const AUTOMOTIVE_QUALIFICATIONS = qualifications;
const imageBindings: Record<string, Array<{ url: string; physicalPage: number }>> = {
  ...assets,
  ...priorAssets,
  // Keep the verified crops when the original page bindings are regenerated.
  ...sourceFigureCorrections,
};
const revisions: Record<string, Pick<Partial<Question>, "explanation" | "choiceExplanations"> | undefined> = editorialExplanations;
// Apply corrections from the official papers while preserving the accepted source packets.
const transcriptions: Record<string, Pick<Partial<Question>, "question" | "choices"> | undefined> = sourceTranscriptionCorrections;
// Clarifications for the published explanations, preserving the reviewed source packet.
const explanationNotes: Partial<Record<string, string>> = {
  "jidosha-2026-first-2-gasoline-q21": "公式正答は③です。②の停止距離は、一般には運転者が危険を認知してから車両が停止するまでの空走距離と制動距離の和を指します。",
  "jidosha-2025-second-2-chassis-q20": "公式正答は①です。③のGPSで通常の三次元位置と受信機の時計のずれを同時に求めるには、4機以上の衛星までの擬似距離を用います。",
};

/**
 * Previous sitting for the five subjects that had only one sitting (W2, 2026-11-06):
 * 令和6年度第2回 (2025-03-23) for 1-small-written / 2-chassis / 3-motorcycle / electrical,
 * 令和7年度第1回 (2025-10-05) for 2-motorcycle. Evidence: data/qualification-staging/automotive/prior-sittings/.
 */
export const AUTOMOTIVE_PRIOR_SITTING_IDS: ReadonlySet<string> = new Set(priorSittings.map((q) => q.id));

/** Existing accepted candidates only. The remaining saved originals stay in staging. */
export const AUTOMOTIVE_QUESTIONS: Question[] = [...reviewed, ...priorSittings].map((q) => ({
  ...q,
  question: transcriptions[q.id]?.question ?? q.question,
  choices: { ...q.choices, ...transcriptions[q.id]?.choices },
  choiceExplanations: revisions[q.id]?.choiceExplanations ?? q.choiceExplanations,
  explanation: [revisions[q.id]?.explanation ?? q.explanation, explanationNotes[q.id]].filter(Boolean).join(" "),
  exam: `jidosha-${q.subject}` as AutomotiveExamCode,
  session: "gakka",
  type: "multiple-choice",
  season: q.season as Season,
  // Question.term is reserved for 電験's upper/lower periods; JASPA uses season.
  term: undefined,
  originalJaspaTerm: q.term,
  difficulty: q.difficulty as Difficulty,
  explanationCoverage: "full",
  license: "JASPA-owner-authorized",
  permissionVerified: true,
  publicGo: 1,
  needsReview: false,
  imageUrls: imageBindings[q.id].map((asset) => asset.url),
  imageAltTexts: imageBindings[q.id].map((asset) => `${q.sourceAttribution} 原問題の図表（PDF ${asset.physicalPage}ページ）`),
}));

export function getAutomotiveQuestions(exam: AutomotiveExamCode): Question[] {
  return AUTOMOTIVE_QUESTIONS.filter((q) => q.exam === exam);
}
