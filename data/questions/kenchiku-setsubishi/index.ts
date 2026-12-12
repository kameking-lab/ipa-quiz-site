import type { KenchikuQuestion as Question } from "./types";
import { readKenchikuSavedSource } from "./saved-source-reader";
import paper2025Am1 from "./2025-am1.json";
import paper2025Am2 from "./2025-am2.json";
import paper2025Pm from "./2025-pm.json";
import paper2026Am1 from "./2026-am1.json";
import paper2026Am2 from "./2026-am2.json";
import paper2026Pm from "./2026-pm.json";
import paper2024Am1 from "./2024-am1.json";
import explanations from "./explanations.json";

const publishedExplanations: Readonly<Record<string, string>> = explanations;

// Originals include documented source corrections. Only the study export is public.
// Q18 remains private until its official-answer/legal interpretation conflict is resolved.
const materials = [paper2025Am1, paper2025Am2, paper2025Pm, paper2026Am1, paper2026Am2, paper2026Pm, paper2024Am1]
  .flatMap(readKenchikuSavedSource)
  .map((q) => {
    if (q.id !== "kenchiku-setsubishi-2026-annual-pm-q44") return q;
    // The PDF starts choice 1 on the next line. Its fragment belongs outside the question stem.
    return { ...q, question: q.question.replace(/2 の放送区域には、Ｍ級の非常放送設備のスピーカーを設$/u, "") };
  });
if (materials.length !== 237 || new Set(materials.map((q) => q.id)).size !== 237) {
  throw new Error("kenchiku-setsubishi material count or IDs mismatch");
}
const special = materials.filter((q) => q.assessmentMode === "reference-only");
if (special.length !== 1 || special[0].id !== "kenchiku-setsubishi-2026-annual-am2-q18" ||
    materials.filter((q) => q.assessmentMode !== "reference-only").length !== 236) {
  throw new Error("kenchiku-setsubishi reference-only boundary mismatch");
}
export const KENCHIKU_SETSUBISHI_QUESTIONS: Question[] = materials;

export const KENCHIKU_SETSUBISHI_STUDY_QUESTIONS = materials
  .filter((q) => q.assessmentMode !== "reference-only")
  .map((q) => {
    const explanation = publishedExplanations[q.id];
    return explanation ? { ...q, explanation } : q;
  });
export const KENCHIKU_SETSUBISHI_REFERENCE_QUESTIONS = special;
