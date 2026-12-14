import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import type { ExamCode, Question } from "@/lib/questions/types";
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
// 旧インデックスは全試験を登録順に 10,000 件ずつ、0.xml から掲載していた。
export const LEGACY_QUESTION_SITEMAP_SIZE = 10_000;
type Candidate = { path: string; question: Question };
type SitemapFile = { exam?: string; entries: () => Entry[] };
const datesByExam = new Map<ExamCode, ReturnType<typeof questionContentDates>>();

function datedEntry({ path, question }: Candidate): Entry {
  // 日付は冊子全体のハッシュで検証する。分割の境界で冊子を切らず、必要な試験だけ照合する。
  const { exam, id } = question;
  let dates = datesByExam.get(exam);
  if (!dates) {
    dates = questionContentDates(QUESTIONS_BY_EXAM[exam] ?? []);
    datesByExam.set(exam, dates);
  }
  const stamp = dates.get(id);
  return { path, date: stamp?.modified, added: stamp?.added };
}

function sitemapFile(candidates: Candidate[], exam?: string): SitemapFile {
  let entries: Entry[] | undefined;
  return {
    exam,
    entries() {
      if (entries) return entries;
      entries = candidates.map(datedEntry);
      // 試験別のみ日付順。旧形式と優先枠は元の順序を保つ。
      if (exam) {
        entries.sort((a, b) => (b.added ?? "").localeCompare(a.added ?? "") || (b.date ?? "").localeCompare(a.date ?? ""));
      }
      return entries;
    },
  };
}

let cached: { chunks?: Chunk[]; priority: SitemapFile; files: Map<string, SitemapFile> } | undefined;

function questionSitemapEntries() {
  if (cached) return cached;
  const byExam = new Map<string, Candidate[]>();
  const priority: Candidate[] = [];
  const legacy: Candidate[] = [];
  for (const question of getSitemapQuestions()) {
    const entries = byExam.get(question.exam) ?? [];
    const entry = { path: questionPagePath(question), question };
    entries.push(entry);
    byExam.set(question.exam, entries);
    legacy.push(entry);
  }
  const files = new Map<string, SitemapFile>();
  for (const [exam, entries] of byExam) {
    // Stable membership when editorial dates change. Order the index separately.
    entries.sort((a, b) => pathOrder.compare(a.path, b.path));
    for (let offset = 0; offset < entries.length; offset += SITEMAP_CHUNK_SIZE) {
      // Assign the existing IDs first so moving URLs out does not shift other chunks.
      const slice: Candidate[] = [];
      for (const entry of entries.slice(offset, offset + SITEMAP_CHUNK_SIZE)) {
        (isPrioritySitemapEntry(exam, entry.question.year) ? priority : slice).push(entry);
      }
      if (slice.length === 0) continue;
      files.set(`${exam}-${1 + offset / SITEMAP_CHUNK_SIZE}.xml`, sitemapFile(slice, exam));
    }
  }
  for (let offset = 0; offset < legacy.length; offset += LEGACY_QUESTION_SITEMAP_SIZE) {
    const id = `${offset / LEGACY_QUESTION_SITEMAP_SIZE}.xml`;
    files.set(id, sitemapFile(legacy.slice(offset, offset + LEGACY_QUESTION_SITEMAP_SIZE)));
  }
  cached = { priority: sitemapFile(priority), files };
  return cached;
}

export function questionSitemapChunks(): Chunk[] {
  if (strictContentGateEnabled()) return [];
  const data = questionSitemapEntries();
  if (data.chunks) return data.chunks;
  const chunks: Chunk[] = [];
  for (const [id, file] of data.files) {
    // 旧 URL は過去の送信分の再取得専用で、現行 index には試験別のみを載せる。
    if (!file.exam) continue;
    const entries = file.entries();
    chunks.push({ id, exam: file.exam, entries, latest: entries[0].added ?? "" });
  }
  // Optional private, build-time Search Console aggregates; never put metrics in XML.
  const signals: SearchSignals = JSON.parse(process.env.SEO_SITEMAP_SIGNALS || "{}");
  data.chunks = orderQuestionChunks(chunks, signals);
  return data.chunks;
}

export function questionSitemapFiles(): ReadonlyMap<string, SitemapFile> {
  return strictContentGateEnabled() ? new Map() : questionSitemapEntries().files;
}

export function priorityQuestionSitemapEntries(): Entry[] {
  return strictContentGateEnabled() ? [] : questionSitemapEntries().priority.entries();
}
