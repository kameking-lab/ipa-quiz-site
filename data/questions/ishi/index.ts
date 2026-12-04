import { appendReplenishedQuestions } from "../published";
import data from "./2026-annual-mondai-a.json";
import source2026ASupplement from "./2026-annual-mondai-a-supplement.json";
import source2026B from "./2026-annual-mondai-b.json";
import source2026F from "./2026-annual-mondai-f.json";


import data2026 from "./2026-annual-mondai-e.json";

import data2025 from "./2025-annual-mondai-d.json";

import mondaiB from "./2025-annual-mondai-b.json";


import mondaiF from "./2025-annual-mondai-f.json";


import type { Question } from "@/lib/questions/types";


import questions from "./2024-annual-mondai-e.json";


import source2026D from "./2026-annual-mondai-d.json";
import source2026C from "./2026-annual-mondai-c.json";
import source2026B from "./2026-annual-mondai-b.json";
import source2026F from "./2026-annual-mondai-f.json";

import source2025C from "./2025-annual-mondai-c.json";

export const ISHI_QUESTIONS = appendReplenishedQuestions(data as Question[], [
  source2026ASupplement.filter(question => question.qNumber <= 73),
  source2026B,
  source2026F,
  data2026,
  data2025,
  mondaiB,
  mondaiF,
  questions,
  source2026C,
  source2026D,
  source2026B,
  source2026F,
  source2025C,
]);
