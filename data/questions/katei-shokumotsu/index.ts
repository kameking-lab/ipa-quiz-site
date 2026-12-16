import type { Question } from "@/lib/questions/types";
import { appendReplenishedQuestions } from "../published";
import round53 from "./round-53.json";
import round54 from "./round-54.json";
import round55 from "./round-55.json";
import round56 from "./round-56.json";
import round57 from "./round-57.json";
import round58 from "./round-58.json";
import round60 from "./round-60.json";
import round61 from "./round-61.json";
import round62 from "./round-62.json";

export const KATEI_SHOKUMOTSU_QUESTIONS = appendReplenishedQuestions(
  [...round62, ...round61, ...round60] as Question[],
  [round58, round57, round56, round55, round54, round53],
);
