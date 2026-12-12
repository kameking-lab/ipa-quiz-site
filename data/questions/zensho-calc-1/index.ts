import type { Question } from "@/lib/questions/types";
import paper from "./2026-annual.json";
import november2025 from "./2025-second.json";

export const ZENSHO_CALC_1_QUESTIONS = [...paper, ...november2025] as Question[];
