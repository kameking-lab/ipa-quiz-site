import { appendReplenishedQuestions } from "../published";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";
import type { Question } from "@/lib/questions/types";
import paper2021 from "./2021-senmon.json";
import paper2022 from "./2022-senmon.json";
import paper2023 from "./2023-senmon.json";
import paper2024 from "./2024-senmon.json";
import data from "./2025-senmon-selected.json";
import supplement from "./2025-senmon-supplement.json";

export const GIJUTSUSHI1_KENSETSU_QUESTIONS = appendReplenishedQuestions(data as Question[], [
  supplement.filter((question) => !isReferenceOnlyQuestionId(question.id)),
  paper2024,
  paper2021,
  paper2023,
  paper2022,
]);

export const QUESTIONS = paper2022 as Question[];
