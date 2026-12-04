import type { Question } from "@/lib/questions/types";
import q0 from "./2023.json";
import q1 from "./2024.json";
import q2 from "./2025.json";

export const QUESTIONS = [...q0, ...q1, ...q2] as Question[];
