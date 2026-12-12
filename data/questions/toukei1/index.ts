import { appendReplenishedQuestions } from "../published";
import suri from "./2025-suri-selected.json";
import suriSources from "./2025-sources.json";
import ouyo from "./2025-ouyo.json";
import type { Question } from "@/lib/questions/types";

const suriQuestions = (suri as Question[]).map(question => ({
  ...question,
  sourcePdfUrl: suriSources.sourcePdfUrl,
  sourceAnswerUrl: suriSources.sourceAnswerUrl,
}));

export const TOUKEI1_QUESTIONS = appendReplenishedQuestions(suriQuestions, [
  ouyo,
]);
