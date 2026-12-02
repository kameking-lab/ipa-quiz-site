import type { Question } from "@/lib/questions/types";
import questions from "../batch3/dojo-osen.json";
/** INT7 public projection; reviewed source manuscripts remain private and unchanged. */
export const QUESTIONS = (questions as Question[]).filter(question => !question.officialScoring);
