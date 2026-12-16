import type { Question } from "@/lib/questions/types";
import basic2023 from "./2023-basic.json";
import ready from "./ready.json";

/** JIA source questions; explanations are independently authored by this site. */
export const GAS_OTSU_QUESTIONS: Question[] = ([...ready, ...basic2023] as Question[])
  .filter(question => question.needsReview === false)
  .sort((a, b) => b.year - a.year || a.session.localeCompare(b.session) || a.qNumber - b.qNumber);
