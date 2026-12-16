import type { Question } from "@/lib/questions/types";
import round36 from "../zensho-marketing/2021-36-marketing.json";
import questions from "./2023-38-marketing.json";

export const ZENSHO_ECO_78_QUESTIONS: Question[] = [
  ...questions as Question[],
  ...(round36 as Question[]).map((question) => ({
    ...question,
    id: `zensho-eco-78-2021-annual-gakka-q${question.qNumber}`,
    exam: "zensho-eco-78" as const,
  })),
];
