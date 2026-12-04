import type { Question } from "@/lib/questions/types";
import { appendReplenishedQuestions } from "../published";
import paper2026A from "./2026-annual-mondai-a.json";
import paper2026ASupplement from "./2026-annual-mondai-a-supplement.json";
import paper2026B from "./2026-annual-mondai-b.json";
import paper2026C from "./2026-annual-mondai-c.json";
import paper2026D from "./2026-annual-mondai-d.json";
import paper2026E from "./2026-annual-mondai-e.json";
import paper2026F from "./2026-annual-mondai-f.json";
import paper2025A from "./2025-annual-mondai-a.json";
import paper2025B from "./2025-annual-mondai-b.json";
import paper2025C from "./2025-annual-mondai-c.json";
import paper2025D from "./2025-annual-mondai-d.json";
import paper2025E from "./2025-annual-mondai-e.json";
import paper2025F from "./2025-annual-mondai-f.json";

export const ISHI_QUESTIONS = appendReplenishedQuestions(paper2026A as Question[], [
  paper2026ASupplement,
  paper2026B,
  paper2026C,
  paper2026D,
  paper2026E,
  paper2026F,
  paper2025A,
  paper2025B,
  paper2025C,
  paper2025D,
  paper2025E,
  paper2025F,
]);
