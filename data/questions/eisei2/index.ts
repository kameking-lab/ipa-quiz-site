import type { Question } from "@/lib/questions/types";
import paper2025 from "./2025-october.json";
import april2025 from "./2025-april.json";
import paper2026 from "./2026-april.json";
import october2026 from "./2026-october.json";
import october2024 from "./2024-october.json";
import april2024 from "./2024-april.json";
import october2023 from "./2023-october.json";

export const EISEI2_QUESTIONS: Question[] = [
  ...(october2026 as Question[]),
  ...(paper2025 as Question[]),
  ...(april2025 as Question[]),
  ...(paper2026 as Question[]),
  ...(october2024 as Question[]),
  ...(april2024 as Question[]),
  ...(october2023 as Question[]),
].sort((a, b) => b.year - a.year || a.qNumber - b.qNumber);
