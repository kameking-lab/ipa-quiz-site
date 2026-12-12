import data from "./two-sittings.json";
import november from "./2026-november.json";
import { normalizeQuestionData } from "@/lib/questions/native-b";
import { appendReplenishedQuestions } from "../published";

// November candidates stay out of the public pool until their source URLs are fixed to the sitting.
export const AMATEUR2_QUESTIONS = appendReplenishedQuestions(data.map(normalizeQuestionData), [
  november.map(normalizeQuestionData),
]);
