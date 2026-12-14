import data from "./two-sittings.json";
import { normalizeQuestionData } from "@/lib/questions/native-b";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

export const GENERAL1_ALL_QUESTIONS = data.map(normalizeQuestionData);
export const GENERAL1_QUESTIONS = GENERAL1_ALL_QUESTIONS.filter(isPracticeReadyQuestion);
