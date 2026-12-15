import type { Question } from "@/lib/questions/types";
import shokuhinPapers from "../shokuhin-eisei-kanshiin/release-papers.json";
import data2026 from "./2026-kiso-selected.json";
import data2025 from "./2025-kiso-selected.json";

// 人事院が両試験に掲載した同一冊子の本文、図版、解説を共用する。
const data2024 = (shokuhinPapers as unknown as Question[])
  .filter((question) => question.year === 2024 && question.session === "kiso" &&
    question.sourcePdfUrl.split("#", 1)[0] === "https://www.jinji.go.jp/content/000007518.pdf")
  .map((question): Question => ({
    ...question,
    id: `rodo-kijun-kantokukan-2024-annual-kiso-q${question.qNumber}`,
    exam: "rodo-kijun-kantokukan",
  }));

export const RODO_KIJUN_KANTOKUKAN_QUESTIONS = [...data2026, ...data2025, ...data2024] as Question[];
