import type { Question } from "@/lib/questions/types";
import explanationCorrections from "../corrections/sharoushi-explanations-20261201.json";

import paper2026 from "./2026-annual.json";

import paper2025 from "./2025-annual.json";

import gakka2024 from "./2024-gakka.json";
import rousai2024 from "./rousai-2024-annual.json";
import koyou2024 from "./koyou-2024-annual.json";
import kenpo2024 from "./kenpo-2024-annual.json";
import kounen2024 from "./kounen-2024-annual.json";
import ippan2024 from "./ippan-2024-annual.json";
import kokunen2024 from "./kokunen-2024-annual.json";

import rousai2023 from "./rousai-2023-annual.json";
import koyou2023 from "./koyou-2023-annual.json";
import kenpo2023 from "./kenpo-2023-annual.json";
import kounen2023 from "./kounen-2023-annual.json";
import ippan2023 from "./ippan-2023-annual.json";
import kokunen2023 from "./kokunen-2023-annual.json";

import rousai2025 from "./rousai-2025-annual.json";

import rousai2026 from "./rousai-2026-annual.json";

import koyou2025 from "./koyou-2025-annual.json";

import koyou2026 from "./koyou-2026-annual.json";

import kenpo2025 from "./kenpo-2025-annual.json";

import kenpo2026 from "./kenpo-2026-annual.json";

import kounen2025 from "./kounen-2025-annual.json";

import kounen2026 from "./kounen-2026-annual.json";

import ippan2025 from "./ippan-2025-annual.json";

import kokunen2025 from "./kokunen-2025-annual.json";

import kokunen2026 from "./kokunen-2026-annual.json";

import ippan2026 from "./ippan-2026-annual.json";


import remainingVerified from "./remaining-verified-20261011.json";

import supplement2026 from "./2026-annual-supplement.json";
import supplement2025 from "./2025-annual-supplement.json";

const correctedExplanations: Partial<Record<string, Pick<Question, "explanation" | "choiceExplanations">>> = explanationCorrections;

/**
 * 第55〜58回の既存択一式。第55回の労基・安衛は追加回のローダーで合流する。
 * 各科目の公式問番号1〜10は独立して保持する。
 */
export const SHAROUSHI_SOURCE_QUESTIONS: Question[] = [
  ...(paper2026 as Question[]),
  ...(paper2025 as Question[]),
  ...(gakka2024 as Question[]),
  ...(rousai2024 as Question[]),
  ...(koyou2024 as Question[]),
  ...(kenpo2024 as Question[]),
  ...(kounen2024 as Question[]),
  ...(ippan2024 as Question[]),
  ...(kokunen2024 as Question[]),
  ...(rousai2023 as Question[]),
  ...(koyou2023 as Question[]),
  ...(kenpo2023 as Question[]),
  ...(kounen2023 as Question[]),
  ...(ippan2023 as Question[]),
  ...(kokunen2023 as Question[]),
  ...(rousai2025 as Question[]),
  ...(rousai2026 as Question[]),
  ...(koyou2025 as Question[]),
  ...(koyou2026 as Question[]),
  ...(kenpo2025 as Question[]),
  ...(kenpo2026 as Question[]),
  ...(kounen2025 as Question[]),
  ...(kounen2026 as Question[]),
  ...(ippan2025 as Question[]),
  ...(ippan2026 as Question[]),
  ...(kokunen2025 as Question[]),
  ...(kokunen2026 as Question[]),
  ...(remainingVerified as Question[]),
  ...(supplement2025 as Question[]),
  ...(supplement2026 as Question[]),
].sort((a, b) => b.year - a.year || a.session.localeCompare(b.session) || a.qNumber - b.qNumber);

export const SHAROUSHI_QUESTIONS = SHAROUSHI_SOURCE_QUESTIONS.map((question) => {
  const correction = correctedExplanations[question.id];
  return correction ? { ...question, explanation: correction.explanation, choiceExplanations: correction.choiceExplanations } : question;
});
