import type { Question } from "@/lib/questions/types";
import { appendReplenishedQuestions } from "../published";
import recent from "../batch1/kyusui.json";
import gakka1From2024 from "../batch1/kyusui-2024-gakka1.json";
import gakka2From2024 from "./2024-gakka-2.json";
import gakka2From2023 from "./2023-annual-gakka2.json";
import gakka1From2021 from "./2021-annual-gakka1.json";
import gakka2From2021 from "./2021-annual-gakka-2.json";

export const KYUSUI_QUESTIONS = appendReplenishedQuestions(recent as Question[], [
  gakka1From2024,
  gakka2From2024,
  gakka2From2023,
  gakka1From2021,
  gakka2From2021,
]);
