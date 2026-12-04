import type { Question } from "@/lib/questions/types";
import early2025 from "./2025-early.json";
import late2025 from "./2025-late.json";
import early2026 from "./2026-early.json";

export const QUESTIONS = [...early2025, ...late2025, ...early2026] as Question[];
