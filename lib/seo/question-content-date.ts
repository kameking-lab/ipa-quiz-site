import { createHash } from "node:crypto";
import { getRecordedLastUpdatedISO } from "@/lib/questions/last-updated";
import type { Question } from "@/lib/questions/types";
import snapshot from "./question-content-dates.json";

type Days = string | (string | null)[];
type PaperDates = { hash: string; dates: Days; added?: Days };
export type ContentDates = Record<string, PaperDates>;

export function questionPapers(questions: Question[]) {
  const papers = new Map<string, Question[]>();
  for (const q of questions) {
    const key = `${q.exam}/${q.year}-${q.season}/${q.session}`;
    const paper = papers.get(key) ?? [];
    paper.push(q);
    papers.set(key, paper);
  }
  for (const paper of papers.values()) paper.sort((a, b) => a.qNumber - b.qNumber || a.id.localeCompare(b.id, "en"));
  return papers;
}

export function paperHash(paper: Question[]) {
  return createHash("sha256").update(JSON.stringify(paper)).digest("base64url");
}

export function questionContentDates(questions: Question[], manifest: ContentDates = snapshot as ContentDates) {
  const dates = new Map<string, { modified?: string; added?: string }>();
  for (const [key, paper] of questionPapers(questions)) {
    const stored = manifest[key];
    const verified = stored && stored.hash === paperHash(paper) ? stored : undefined;
    paper.forEach((q, i) => {
      const day = (days?: Days) => typeof days === "string" ? days : days?.[i] ?? undefined;
      dates.set(q.id, {
        modified: day(verified?.dates) ?? getRecordedLastUpdatedISO(q)?.slice(0, 10),
        added: day(verified?.added),
      });
    });
  }
  return dates;
}
