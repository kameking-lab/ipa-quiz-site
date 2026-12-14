import type { Question } from "@/lib/questions/types";
import { QUESTIONS as OTSU4_QUESTIONS } from "../kikenbutsu-otsu4";

type Exam = "kikenbutsu-otsu1" | "kikenbutsu-otsu2" | "kikenbutsu-otsu3" | "kikenbutsu-otsu5" | "kikenbutsu-otsu6";

/** 問1〜25は乙種公表版の共通問題。第4類版と同一のため解説を共有する。 */
export function commonQuestions(exam: Exam): Question[] {
  const original = "https://www.shoubo-shiken.or.jp/content/kikenbutsu_otsu.pdf";
  return OTSU4_QUESTIONS.filter((question) => question.qNumber <= 25).map((question) => {
    const page = question.sourcePdfUrl.split("#page=")[1];
    return {
      ...question,
      id: `${exam}-2026-published-q${question.qNumber}`,
      exam,
      // 乙1・2・6の共通問題は同版の正答表を再照合するまで出題しない。
      ...(exam === "kikenbutsu-otsu1" || exam === "kikenbutsu-otsu2" || exam === "kikenbutsu-otsu6"
        ? { needsReview: true }
        : {}),
      topicTags: [exam, question.category],
      // 問題文・選択肢は第4類版で文字起こし済み。原問画像の表示が残っている問だけ共通版の頁に差し替える。
      ...(question.imageUrls?.length ? { imageUrls: [`/images/questions/kikenbutsu-otsu-common/2026-page-${page.padStart(2, "0")}.webp`] } : {}),
      sourcePdfUrl: `${original}#page=${page}`,
      sourceAnswerUrl: `${original}#page=44`,
      license: "SHOUBO-owner-authorized",
    };
  });
}
