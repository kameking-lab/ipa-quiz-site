import { filterQuestions } from "@/lib/questions/filter";
import { deriveSavedReviewPool, deriveSessionPool } from "@/lib/questions/session-pool";
import type { Question, QuizMode } from "@/lib/questions/types";
import { createHistoryStore } from "@/lib/storage/history";
import { restoreStudy, studyOwner } from "./portable-storage";
import type { Material } from "../shared/material-types";

// Only selects candidate packs. Downloads.open verifies the signed lease
// and owner before a badge or question is shown. Never write a failed snapshot.
export async function restoreSavedSession(candidate: string | null) {
  let packOwner = candidate;
  try {
    const owner = await studyOwner(candidate);
    if (owner !== candidate) packOwner = null;
    await restoreStudy(owner);
    return { owner, packOwner, canPersist: true as const };
  } catch (error) {
    return { owner: null, packOwner, canPersist: false as const, error };
  }
}

export function savedPool(questions: Question[], selection: QuizMode | "unscheduled", year: string, category: string, session: string) {
  if (year && !/^\d{4}$/.test(year)) return [];
  const mode = selection === "unscheduled" ? "review" : selection;
  const filtered = filterQuestions(questions, {
    mode, year: year ? Number(year) : undefined, category: category || undefined,
    session: session as Question["session"] || undefined, inOrder: mode === "year",
  }, mode === "review" ? undefined : createHistoryStore());
  if (mode === "review") return deriveSavedReviewPool(filtered, selection === "unscheduled");
  const ids = deriveSessionPool(filtered.map(q => q.id), mode, Object.fromEntries(filtered.map(q => [q.id, q.category])));
  const byId = new Map(filtered.map(q => [q.id, q]));
  return ids.map(id => byId.get(id)!);
}

const ORIGIN = "https://www.kakomon-ai.jp";
export function materialTarget(href: string, materials: Pick<Material, "href">[]) {
  let url: URL;
  try { url = new URL(href, ORIGIN); } catch { return -1; }
  if (url.origin !== ORIGIN) return -1;
  return materials.findIndex(item => item.href === url.pathname + url.search);
}

// The reader components share the web links. Match only the current
// edition's index or its collection, leaving citations and PDFs alone.
export function isMaterialList(href: string, current: Pick<Material, "kind" | "href">) {
  let url: URL;
  try { url = new URL(href, ORIGIN); } catch { return false; }
  if (url.origin !== ORIGIN || url.search) return false;
  const parent = current.href.slice(0, current.href.lastIndexOf("/"));
  const path = url.pathname.replace(/\/$/, "");
  switch (current.kind) {
    case "secondary": return path === "/denken2/secondary";
    case "fp1":
    case "fp1-extension":
    case "fp2":
    case "fp3":
    case "sentaku":
      return path === parent || path === parent.slice(0, parent.lastIndexOf("/"));
    case "chusho":
    case "native": return path === parent;
    default: return false;
  }
}
