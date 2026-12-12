import type { Question } from "@/lib/questions/types";
import y2026 from "@/data/qualification-staging/sogo-ryoko/2026.json";
import y2025 from "@/data/qualification-staging/sogo-ryoko/2025.json";
import { projectStagedQuestions } from "../batch4/project-staged";

// 公開用の解説のみを補足し、審査時の原稿はそのまま保持する。
const publicExplanations: Partial<Record<string, string>> = {
  "sogo-ryoko-2026-yakkan-q3": "旅行開始から終了までの間、団体で行動するときは、安全で円滑な旅行のために旅行業者の指示に従う必要があります。添乗員の同行は旅行の内容によって決まり、代替の宿泊先に必ず上位の等級を用意する義務もありません。保護措置の費用は、旅行業者に責任がない場合には旅行者が負担します。",
  "sogo-ryoko-2025-hoki-q5": "契約書面は成立した契約の内容を確認するための書面なので、手配旅行でも契約締結の年月日を記載します。企画旅行の申込方法や契約成立に関する事項は、契約前の説明と区別します。旅行相談の契約は交付の例外であり、旅行者以外との取引の書面には変更・解除に関する事項は求められません。",
};

export const SOGO_RYOKO_QUESTIONS: Question[] = projectStagedQuestions(
  [...y2026, ...y2025],
  "/images/questions/sogo-ryoko",
).map(question => {
  const explanation = publicExplanations[question.id];
  return explanation ? { ...question, explanation } : question;
});
