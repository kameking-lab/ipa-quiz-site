import type { Question } from "@/lib/questions/types";
import y2026 from "@/data/qualification-staging/sogo-ryoko/2026.json";
import y2025 from "@/data/qualification-staging/sogo-ryoko/2025.json";
import { projectStagedQuestions } from "../batch4/project-staged";

// 公開用の解説のみを補足し、審査時の原稿はそのまま保持する。
const publicExplanations: Partial<Record<string, string>> = {
  "sogo-ryoko-2026-yakkan-q3": "募集型企画旅行では、旅行開始後から終了までに団体で行動する際、安全で円滑な旅行に必要な旅行業者の指示に従います。添乗員等を同行させるかは旅行の内容に応じて決めます。代替宿泊先については契約内容に沿うよう努め、元の施設より上の等級にする義務はありません。疾病などに伴う保護措置の費用は、旅行業者に責任がない場合には旅行者が負担します。",
  "sogo-ryoko-2025-hoki-q5": "手配旅行の契約書面にも、契約がいつ成立したかを示すために締結年月日を記載します。企画旅行の申込方法や契約の成立に関する事項は契約前の取引条件の説明事項で、成立後に交付する契約書面の法定記載事項からは除かれます。旅行相談の契約は契約書面の交付の例外です。運送・宿泊機関など旅行者以外との取引では、契約の変更・解除に関する事項は書面の法定記載事項に含まれません。",
};

export const SOGO_RYOKO_QUESTIONS: Question[] = projectStagedQuestions(
  [...y2026, ...y2025],
  "/images/questions/sogo-ryoko",
).map(question => {
  const explanation = publicExplanations[question.id];
  return explanation ? { ...question, explanation } : question;
});
