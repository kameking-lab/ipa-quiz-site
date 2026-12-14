import type { Question } from "@/lib/questions/types";
import { appendReplenishedQuestions } from "@/data/questions/published";
import annual2025 from "./2025-annual.json";
import annual2026 from "./2026-annual.json";

export const MAFF_CHIKUSAN_QUESTIONS: Question[] = appendReplenishedQuestions([], [annual2025, annual2026]);
