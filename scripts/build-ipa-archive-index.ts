import duplicates from "../docs/question-sources/ipa-archive-duplicates.json";
import { IPA_TOP_CODES } from "../lib/seo/ipa-top";
import { isPracticeReadyQuestion } from "../lib/questions/filter";
import { questionPagePath } from "../lib/seo/question-url";
import { sharedPaperRepresentative } from "../lib/seo/question-canonical";
import type { Question } from "../lib/questions/types";
import missingFigures from "../data/questions/missing-figure-ids.json";

// These IDs existed in published IPA modules, but the registry now omits them.
const omittedIds = [...missingFigures, "st-2009a-am2-q23"];
const ipaCodes = new Set<string>(IPA_TOP_CODES);

// Prefer published 301 destinations when a booklet slot has several playable transcriptions.
const publishedBookletTargets = new Set([
  "db-2012a-am1-q15",
  "au-2016a-am1-q7",
  "nw-2016h-am1-q2",
  "nw-2017h-am1-q16",
  "nw-2019h-am1-q10",
  "db-2023a-am1-q6",
  "db-2023a-am1-q13",
]);

function bookletTargetPriority(q: Question) {
  if (publishedBookletTargets.has(q.id)) return 2;
  return q.exam === "sc" ? 1 : 0;
}

function ranges(numbers: number[]) {
  const result: string[] = [];
  const sorted = [...new Set(numbers)].sort((a, b) => a - b);
  for (let i = 0; i < sorted.length; i++) {
    const first = sorted[i];
    while (sorted[i + 1] === sorted[i] + 1) i++;
    result.push(first === sorted[i] ? String(first) : first + "-" + sorted[i]);
  }
  return result.join(",");
}

export function buildIpaArchiveIndex(questions: Question[]) {
  const papers = new Map<string, Map<string, number[]>>();
  function add(path: string, disposition: string) {
    const paper = path.slice(3, path.lastIndexOf("/"));
    const number = Number(path.slice(path.lastIndexOf("/q") + 2));
    const rules = papers.get(paper) ?? new Map<string, number[]>();
    const list = rules.get(disposition) ?? [];
    list.push(number);
    rules.set(disposition, list);
    papers.set(paper, rules);
  }

  // Shared morning I uses the same official booklet and printed number across exams.
  const ipa = questions.filter(q => ipaCodes.has(q.exam));
  const samePaper = new Map<string, Question>();
  const sourceKey = (q: Question) => [q.sourcePdfUrl, q.year, q.season, q.session, q.qNumber].join("|");
  for (const q of ipa.filter(isPracticeReadyQuestion)) {
    const key = sourceKey(q);
    const current = samePaper.get(key);
    if (!current || (bookletTargetPriority(q) - bookletTargetPriority(current) ||
        current.id.localeCompare(q.id, "en")) > 0) {
      samePaper.set(key, q);
    }
  }
  const byId = new Map(ipa.map(q => [q.id, q]));
  const duplicatesById: Record<string, string> = duplicates;
  for (const q of ipa) {
    const ready = isPracticeReadyQuestion(q);
    const printed = q.session === "am1" ? samePaper.get(sourceKey(q)) : undefined;
    const duplicate = byId.get(duplicatesById[q.id]);
    const target = ready ? q : printed ?? (duplicate && isPracticeReadyQuestion(duplicate) ? duplicate : undefined);
    const representative = target && sharedPaperRepresentative(ipa, target);
    // A playable exam-specific page retains its own content and canonical. Only
    // a variant spelling or a previously broken URL redirects to its representative.
    let rule = "gone";
    if (representative) {
      if (!ready && !printed) rule = questionPagePath(representative);
      else if (representative.exam === q.exam) rule = "live";
      else rule = (ready ? "alias/" : "redirect/") + representative.exam;
    }
    add(questionPagePath(q), rule);
  }
  const livePaths = new Set(ipa.map(questionPagePath));
  for (const id of omittedIds) {
    const old = /^(\w+)-(\d{4})([ha])-(am[12]?)-q(\d+)$/.exec(id);
    if (!old || !ipaCodes.has(old[1])) continue;
    const path = `/q/${old[1]}/${old[2]}-${old[3] === "a" ? "autumn" : "spring"}/${old[4]}/q${old[5]}`;
    if (!livePaths.has(path)) add(path, "gone");
  }
  return Object.fromEntries([...papers].sort(([a], [b]) => a.localeCompare(b, "en")).map(([paper, rules]) =>
    [paper, Object.fromEntries([...rules].sort(([a], [b]) => a.localeCompare(b, "en")).map(([rule, numbers]) => [rule, ranges(numbers)]))]));
}
