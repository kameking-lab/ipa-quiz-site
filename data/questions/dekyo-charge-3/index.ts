import type { Question } from "@/lib/questions/types";
import { appendReplenishedQuestions } from "../published";
import first2025 from "./2025-first.json";
import round2From2025 from "./2025-round2.json";
import round1From2026 from "./2026-round1.json";

// Crops with placeholder choices still need the official answer choices transcribed.
const transcribedRound2From2025 = round2From2025.filter(question =>
  !Object.values(question.choices).every(choice => choice.startsWith("解答群の"))
);

export const DEKYO_CHARGE_3_QUESTIONS = appendReplenishedQuestions(round1From2026 as Question[], [
  first2025,
  transcribedRound2From2025,
]);
