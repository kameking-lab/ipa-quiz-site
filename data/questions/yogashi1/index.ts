import type { Question } from "@/lib/questions/types";
import questions0 from "./2025-late.json";
import questions2024 from "./2024-late.json";

export const YOGASHI1_QUESTIONS: Question[] = [...questions2024, ...questions0] as Question[];
