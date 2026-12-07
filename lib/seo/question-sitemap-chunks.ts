import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { ALL_QUESTIONS } from "@/data/questions";
import { questionContentDates } from "./question-content-date";
import { questionPagePath } from "./question-url";
import { getSitemapQuestions, SITEMAP_CHUNK_SIZE } from "./sitemap-pagination";
import { isPrioritySitemapEntry } from "./sitemap-priority";

type Entry = { path: string; date?: string; added?: string };
type Chunk = { id: string; exam: string; entries: Entry[]; latest: string };
type SearchSignals = Record<string, { notIndexed?: number; impressions?: number }>;

// Families identified in the December indexing review. Use the observed cohort
// when there is no newer per-exam coverage export; never invent counts.
const coveragePriority = /^(?:zensho-(?:calc|english|eco)(?:-|$)|kanken-|jobpass(?:3)?$|kokuzei-senmonkan$|kouku-kanseikan$)/;

export function orderQuestionChunks(chunks: Chunk[], signals: SearchSignals) {
  const hasCoverage = Object.values(signals).some(signal => signal.notIndexed !== undefined);
  return chunks.sort((a, b) =>
    (signals[b.exam]?.notIndexed ?? 0) - (signals[a.exam]?.notIndexed ?? 0) ||
    (!hasCoverage && Number(coveragePriority.test(b.exam)) - Number(coveragePriority.test(a.exam))) ||
    b.latest.localeCompare(a.latest) ||
    (signals[b.exam]?.impressions ?? 0) - (signals[a.exam]?.impressions ?? 0) ||
    b.entries.length - a.entries.length || a.id.localeCompare(b.id, "en", { numeric: true }),
  );
}

const pathOrder = new Intl.Collator("en", { numeric: true });
let cached: { chunks: Chunk[]; priority: Entry[] } | undefined;

function questionSitemapEntries() {
  if (cached) return cached;
  const dates = questionContentDates(ALL_QUESTIONS);
  const byExam = new Map<string, (Entry & { inPrioritySitemap: boolean })[]>();
  const priority: Entry[] = [];
  for (const q of getSitemapQuestions()) {
    const entries = byExam.get(q.exam) ?? [];
    const stamp = dates.get(q.id);
    entries.push({
      path: questionPagePath(q),
      date: stamp?.modified,
      added: stamp?.added,
      inPrioritySitemap: isPrioritySitemapEntry(q.exam, q.year),
    });
    byExam.set(q.exam, entries);
  }
  const chunks: Chunk[] = [];
  for (const [exam, entries] of byExam) {
    // Stable membership when editorial dates change. Order the index separately.
    entries.sort((a, b) => pathOrder.compare(a.path, b.path));
    for (let offset = 0; offset < entries.length; offset += SITEMAP_CHUNK_SIZE) {
      // Assign the existing IDs first so moving URLs out does not shift other chunks.
      const slice: Entry[] = [];
      for (const entry of entries.slice(offset, offset + SITEMAP_CHUNK_SIZE)) {
        (entry.inPrioritySitemap ? priority : slice).push(entry);
      }
      if (slice.length === 0) continue;
      slice.sort((a, b) => (b.added ?? "").localeCompare(a.added ?? "") || (b.date ?? "").localeCompare(a.date ?? ""));
      chunks.push({ id: `${exam}-${1 + offset / SITEMAP_CHUNK_SIZE}.xml`, exam, entries: slice, latest: slice[0].added ?? "" });
    }
  }
  // Optional private, build-time Search Console aggregates; never put metrics in XML.
  const signals: SearchSignals = JSON.parse(process.env.SEO_SITEMAP_SIGNALS || "{}");
  cached = { chunks: orderQuestionChunks(chunks, signals), priority };
  return cached;
}

export function questionSitemapChunks(): Chunk[] {
  return strictContentGateEnabled() ? [] : questionSitemapEntries().chunks;
}

export function priorityQuestionSitemapEntries(): Entry[] {
  return strictContentGateEnabled() ? [] : questionSitemapEntries().priority;
}
