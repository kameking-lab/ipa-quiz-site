import type { RejudgeDecision } from "./revised-data";

const starterStatement = "jidosha-2023-second-2-diesel-q13";
const starterFillIns = new Set([
  "jidosha-2022-first-2-diesel-q13",
  "jidosha-2024-first-2-diesel-q12",
  "jidosha-2025-second-2-diesel-q12",
]);

/** Keep official-paper corrections with the recipe so rebuilding cannot restore rejected repeats. */
export function correctRejudgeDecisions(exam: string, decisions: readonly RejudgeDecision[]): RejudgeDecision[] {
  if (exam !== "jidosha-2-diesel") return [...decisions];
  return decisions.map(decision => {
    const { a, b, kind } = decision;
    if (kind !== "C" || !((a === starterStatement && starterFillIns.has(b)) ||
        (b === starterStatement && starterFillIns.has(a)))) return decision;
    // 20240324_2d.pdf p.6, No.13 selects an incorrect statement about
    // the starter. 20221002_2d.pdf p.7 and 20241006_2d.pdf p.6 ask
    // for the correct back-EMF/current combination. The 20260322 question
    // uses the same fill-in format. The separate A decisions still apply.
    return { ...decision, status: "reject",
      reason: "令和5年度下期問13は不適切な記述を選ぶ設問で、逆起電力・電流の空欄補充とは設問と選択肢が異なる。同じ論点として集計する。" };
  });
}
