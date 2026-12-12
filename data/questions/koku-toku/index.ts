import type { Question } from "@/lib/questions/types";
import { appendReplenishedQuestions } from "../published";
import februaryHouki from "./2026-february-houki.json";
import februaryKogaku from "./2026-february-kogaku.json";
import juneHouki from "./2026-june-houki.json";
import juneKogaku from "./2026-june-kogaku.json";
import octoberHouki from "./2026-october-houki.json";
import octoberKogaku from "./2026-october-kogaku.json";

export const KOKU_TOKU_QUESTIONS = appendReplenishedQuestions(
  [...februaryHouki, ...februaryKogaku, ...juneHouki, ...juneKogaku] as Question[],
  [octoberHouki, octoberKogaku],
);
