import { learningAssetUrls } from "@/lib/learning-assets";
import { questionSourceEdition, questionSourceExam } from "@/lib/questions/source-label";
import type { Question } from "@/lib/questions/types";
import { paperQuestionPath } from "@/lib/seo/question-paper";

export function offlineQuestionLink(question: Question) {
  return {
    id: question.id,
    exam: question.exam,
    href: paperQuestionPath(question),
    label: `${questionSourceExam(question)} ${questionSourceEdition(question)} 問${question.qNumber}`,
  };
}

export type OfflineQuestionLink = ReturnType<typeof offlineQuestionLink>;

// Embedded in the document so the worker also sees lazy and unrevealed figures.
export function questionAssets(question: Question) {
  try {
    const paths = learningAssetUrls(question).map(raw => {
      const url = new URL(raw);
      return url.origin === "https://www.kakomon-ai.jp" ? url.pathname + url.search : raw;
    });
    return encodeURIComponent(JSON.stringify(paths));
  } catch { return undefined; }
}
