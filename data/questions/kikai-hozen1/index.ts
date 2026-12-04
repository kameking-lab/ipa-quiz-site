import type { Question } from "@/lib/questions/types";
import round2025 from "./2025-round2.json";
import round2024 from "./2024-round2.json";
import round2023 from "./2023-round2.json";

export const QUESTIONS: Question[] = [...round2025, ...round2024, ...round2023] as Question[];
