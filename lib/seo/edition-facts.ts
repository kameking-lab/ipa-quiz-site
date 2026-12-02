import { questionSourceLinks } from "@/lib/questions/source-link";
import type { Question } from "@/lib/questions/types";

// A badge represents a whole session. Link it only when every item points
// to the same official answer source; mixed papers keep their per-item sources.
export function sessionAnswerSource(items: Question[]) {
  const sources = new Map<string, Question>();
  for (const q of items) {
    if (q.sourceAnswerKind || !(q.sourceAnswerArchiveUrl ?? q.sourceAnswerUrl)?.startsWith("https://")) return;
    sources.set(JSON.stringify([q.sourcePdfUrl, q.sourceArchiveUrl, q.sourceAnswerUrl, q.sourceAnswerArchiveUrl]), q);
  }
  const links = [...sources.values()].map(q => questionSourceLinks(q).answer);
  const first = links[0];
  if (first && links.every(link => link?.href === first.href)) return first;
}

export function editionExamDates(questions: Question[]) {
  return [...new Set(questions.map(q => q.examDate?.trim()).filter(Boolean))].join("、");
}
