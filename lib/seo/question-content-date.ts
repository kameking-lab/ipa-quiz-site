import { createHash } from "node:crypto";
import { getRecordedLastUpdatedISO } from "@/lib/questions/last-updated";
import type { Question } from "@/lib/questions/types";
import snapshot from "./question-content-dates.json";

type Days = string | (string | null)[];
type PaperDates = {
  hash?: string;
  dates: Days;
  added?: Days;
  recordHashes?: (string | null)[];
  pending?: string[];
};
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

export function questionContentHash(question: Question) {
  return createHash("sha256").update(JSON.stringify(question)).digest("base64url").slice(0, 22);
}

export function contentDay(days: Days | undefined, index: number | undefined) {
  if (index === undefined) return undefined;
  return typeof days === "string" ? days : days?.[index] ?? undefined;
}

export function questionContentDates(questions: Question[], manifest: ContentDates = snapshot as ContentDates) {
  const dates = new Map<string, { modified?: string; added?: string }>();
  for (const [key, paper] of questionPapers(questions)) {
    const stored = manifest[key];
    const verified = stored?.hash && stored.hash === paperHash(paper);
    const positions = !verified && stored?.recordHashes
      ? new Map(stored.recordHashes.map((hash, i) => [hash, i]))
      : undefined;
    const pending = new Set(stored?.pending);
    paper.forEach((q, i) => {
      const index = verified ? i : positions?.get(questionContentHash(q));
      dates.set(q.id, {
        modified: contentDay(stored?.dates, index) ?? (pending.has(q.id) ? undefined : getRecordedLastUpdatedISO(q)?.slice(0, 10)),
        added: contentDay(stored?.added, index),
      });
    });
  }
  return dates;
}
