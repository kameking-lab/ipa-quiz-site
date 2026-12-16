import type { Question } from "@/lib/questions/types";
import y2026 from "@/data/qualification-staging/shiho-tanto/2026.json";
import y2025 from "@/data/qualification-staging/shiho-tanto/2025.json";
import { projectStagedQuestions } from "../batch4/project-staged";
import y2024 from "./2024.json";
import y2023 from "./2023.json";
import y2022 from "./2022.json";

export const SHIHO_TANTO_QUESTIONS: Question[] = [
  ...projectStagedQuestions([...y2026, ...y2025]),
  ...(y2024 as Question[]),
  ...(y2023 as Question[]),
  ...(y2022 as Question[]),
];
