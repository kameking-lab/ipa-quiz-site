import type { Question } from "@/lib/questions/types";
import { qualificationGroupPath, QUALIFICATION_GROUPS } from "@/lib/qualifications/groups";
import { topicEvidence } from "./topic-evidence";
import { supportsExamTopicRoute } from "./topic-destinations";
import { isSubjectName, topicTagToSlug } from "./topic-names";
import { examTopicIntroduction } from "./exam-topic-intros";

type Groups = Map<string, Question[]>;
type TopicRedirectGroups = Record<string, readonly string[]>;

function topicSourcePath(key: string) {
  const separator = key.indexOf("/");
  const scope = key.slice(0, separator);
  const slug = encodeURIComponent(key.slice(separator + 1));
  return scope === "topics" ? `/topics/${slug}` : `/${scope}/topic/${slug}`;
}

function add(groups: Groups, key: string, question: Question) {
  const group = groups.get(key);
  if (group) group.push(question);
  else groups.set(key, [question]);
}

const examParents = new Map(QUALIFICATION_GROUPS.filter(g => !Object.hasOwn(g.members, g.slug))
  .map(g => [g.slug, qualificationGroupPath(g.slug)]));

function examHome(exam: string) {
  return examParents.get(exam) ?? `/${exam}`;
}

function membership(pool: Question[]) {
  return JSON.stringify(pool.map(q => q.id).sort());
}

function hasSubjectEvidence(pool: Question[], name: string) {
  if (pool.length < 4 || !isSubjectName(name)) return false;
  const evidence = topicEvidence(pool, name);
  return Boolean(evidence.mentions && evidence.related.length);
}

// Build offline. Only the compact list of source names per final destination
// is used by middleware; no question text or registry enters its bundle.
export function buildTopicRedirects(questions: Question[], published: TopicRedirectGroups) {
  const tags: Groups = new Map();
  const categories: Groups = new Map();
  const exams: Groups = new Map();
  const editions: Groups = new Map();
  for (const q of questions) {
    add(exams, q.exam, q);
    add(editions, `/${q.exam}/${q.year}-${q.season}`, q);
    add(categories, `${q.exam}/${q.category}`, q);
    const names = q.topicTags.length ? q.topicTags : [q.category];
    for (const slug of new Set(names.map(topicTagToSlug).filter(Boolean))) add(tags, slug, q);
  }
  const byMembers = new Map<string, string>();
  for (const [path, pool] of editions) byMembers.set(membership(pool), path);
  for (const [exam, pool] of exams) byMembers.set(membership(pool), examHome(exam));

  const decisions = new Map<string, string>();
  const categoryPath = (q: Question) => `/${q.exam}/topic/${encodeURIComponent(q.category)}`;
  const editionPath = (q: Question) => `/${q.exam}/${q.year}-${q.season}`;
  function commonEditionOrExam(pool: Question[]) {
    const first = pool[0];
    return pool.every(q => q.year === first.year && q.season === first.season)
      ? editionPath(first) : examHome(first.exam);
  }
  for (const [key, pool] of categories) {
    const signature = membership(pool);
    const identical = byMembers.get(signature);
    const first = pool[0];
    if (identical || !supportsExamTopicRoute(first.exam) ||
        (!examTopicIntroduction(first.exam, first.category) && !hasSubjectEvidence(pool, first.category))) {
      decisions.set(key, identical ?? commonEditionOrExam(pool));
    } else {
      byMembers.set(signature, categoryPath(first));
    }
  }

  const keptTags = new Set<string>();
  const sortedTags = [...tags].sort(([a], [b]) => a.localeCompare(b, "ja") || a.localeCompare(b, "en"));
  for (const [slug, pool] of sortedTags) {
    if (exams.has(slug) || !hasSubjectEvidence(pool, slug)) continue;
    const signature = membership(pool);
    const identical = byMembers.get(signature);
    if (identical) decisions.set(`topics/${slug}`, identical);
    else {
      keptTags.add(slug);
      byMembers.set(signature, `/topics/${encodeURIComponent(slug)}`);
    }
  }
  for (const [slug, pool] of tags) {
    const key = `topics/${slug}`;
    if (keptTags.has(slug) || decisions.has(key)) continue;
    const first = pool[0];
    const sameExam = pool.every(q => q.exam === first.exam);
    let parent: string;
    if (sameExam && pool.every(q => q.category === first.category)) {
      parent = decisions.get(`${first.exam}/${first.category}`) ?? categoryPath(first);
    } else {
      // All members must carry the parent tag. Prefer the narrowest such hub.
      const common = first.topicTags.map(topicTagToSlug).filter(t => keptTags.has(t))
        .filter(t => pool.every(q => q.topicTags.some(name => topicTagToSlug(name) === t)))
        .sort((a, b) => tags.get(a)!.length - tags.get(b)!.length);
      parent = common.length ? `/topics/${encodeURIComponent(common[0])}`
        : sameExam ? commonEditionOrExam(pool) : "/topics";
    }
    decisions.set(key, parent);
  }

  // A change in the pool can reclassify a topic or turn it into an alias.
  // Keep published aliases and keep their destinations directly reachable.
  const publishedDestinations = new Set(Object.keys(published));
  const publishedByPath = new Map<string, string>();
  for (const [destination, sources] of Object.entries(published)) {
    for (const source of sources) {
      publishedByPath.set(topicSourcePath(source), destination);
      decisions.set(source, destination);
    }
  }

  const byDestination: Record<string, string[]> = {};
  for (const [key, candidate] of [...decisions].sort(([a], [b]) => a < b ? -1 : 1)) {
    if (publishedDestinations.has(topicSourcePath(key))) continue;
    const destination = publishedByPath.get(candidate) ?? candidate;
    (byDestination[destination] ??= []).push(key);
  }
  return byDestination;
}
