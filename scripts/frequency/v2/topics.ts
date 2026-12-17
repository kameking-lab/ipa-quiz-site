import { textGrams } from "../scoring";
import { pairKey } from "../stage-e";
import type { PilotQuestion } from "./corpus";

export interface Topic {
  topicId: string;
  name: string;
  rule: string;
  includes: string[];
  excludes: string[];
  anchors: string[];
  revision: string;
}

export interface TopicDecision {
  questionId: string;
  topicId: string;
  reason: string;
  source: string;
  domain?: string;
}

export function topicDecisions(questions: PilotQuestion[], dictionary: Topic[], judgments: TopicDecision[]) {
  const byId = new Map(questions.map(q => [q.id, q]));
  const dictionaryById = new Map(dictionary.map(topic => [topic.topicId, topic]));
  if (dictionaryById.size !== dictionary.length) throw new Error("論点ID重複");
  const assigned = new Map<string, string>();
  const domains = new Map(judgments.map(row => [row.questionId, row.domain]));
  const domainOf = (q: PilotQuestion) => domains.get(q.id) || q.domain;
  for (const decision of judgments) {
    const q = byId.get(decision.questionId);
    const topic = dictionaryById.get(decision.topicId);
    const anchor = topic && byId.get(topic.anchors[0]);
    if (!q || !topic || !anchor || assigned.has(q.id) || q.subject !== anchor.subject ||
        domainOf(q) !== domainOf(anchor) || !decision.reason.trim() || !decision.source.trim()) {
      throw new Error(`論点判定が不正 ${decision.questionId}`);
    }
    assigned.set(q.id, topic.topicId);
  }
  for (const topic of dictionary) {
    if (!topic.topicId || !topic.name || !topic.rule || !topic.includes.length || !topic.excludes.length ||
        !topic.revision || new Set(topic.anchors).size !== topic.anchors.length ||
        topic.anchors.length < 1 || topic.anchors.length > 3 ||
        !topic.anchors.every(id => assigned.get(id) === topic.topicId)) {
      throw new Error(`論点辞書の根拠不足 ${topic.topicId}`);
    }
  }
  return {
    assigned,
    records: questions.map(q => ({
      questionId: q.id, inputHash: q.hash, topicId: assigned.get(q.id) ?? null,
      decision: assigned.has(q.id) ? "assigned" : "unresolved",
      ...judgments.find(j => j.questionId === q.id),
    })),
  };
}

const weights = [0.35, 0.30, 0.25, 0.10];

function sourceFeatures(q: PilotQuestion) {
  const prompt = q.prompt.replace(/(?:に関する)?次の(?:記述|文章)のうち|(?:として[、,]?)?(?:最も)?(?:適切|適当|不適切|不適当|正しい|誤っている)(?:でない)?ものは(?:次のうち)?どれか[。．]?/gu, "");
  return [
    [prompt, ...q.conditions],
    q.answers.map(key => q.choices[key] ?? ""),
    q.answers.map(key => q.choiceExplanations[key]).filter(Boolean).concat(q.explanation),
    Object.values(q.choices),
  ].map(values => new Set(values.flatMap(text => [...textGrams(text)])));
}

function weightedSimilarity(a: Set<string>, b: Set<string>, frequencies: Map<string, number>, n: number) {
  if (!a.size || !b.size) return 0;
  const weight = (gram: string) => frequencies.get(gram)! / n >= 0.15 ? 0.15 : 1;
  let union = 0;
  let shared = 0;
  for (const gram of a) {
    const w = weight(gram);
    union += w;
    if (b.has(gram)) shared += w;
  }
  for (const gram of b) if (!a.has(gram)) union += weight(gram);
  return shared / union;
}

export function topicCandidates(questions: PilotQuestion[], assigned: ReadonlyMap<string, string>,
  legacy: ReadonlySet<string>) {
  const sections = new Map<string, PilotQuestion[]>();
  const files = new Map<string, ReturnType<typeof explain>>();
  function explain(q: PilotQuestion, matches: { id: string; score: number; legacyTopic: boolean; sameFigure: boolean }[]) {
    const neighbors = matches.slice(0, 8);
    const choices = [...new Set(matches.flatMap(match => assigned.get(match.id) ?? []))].slice(0, 5);
    return { questionId: q.id, neighbors, topicCandidates: choices,
      excludedNeighbors: matches.slice(8, 11).map(match => ({ ...match, reason: "類似候補上限外" })) };
  }
  for (const q of questions) {
    const key = JSON.stringify([q.subject, q.domain]);
    const section = sections.get(key) ?? [];
    section.push(q);
    sections.set(key, section);
  }
  for (const rows of sections.values()) {
    const features = rows.map(sourceFeatures);
    const frequencies = weights.map((_, field) => {
      const df = new Map<string, number>();
      for (const row of features) for (const gram of row[field]) df.set(gram, (df.get(gram) ?? 0) + 1);
      return df;
    });
    const matches = rows.map(() => [] as Parameters<typeof explain>[1]);
    for (const [i, a] of rows.entries()) {
      for (let j = 0; j < i; j++) {
        const b = rows[j];
        const score = weights.reduce((sum, weight, field) =>
          sum + weight * weightedSimilarity(features[i][field], features[j][field], frequencies[field], rows.length), 0);
        const legacyTopic = legacy.has(pairKey(a.id, b.id));
        const sameFigure = a.figures.some(figure => b.figures.includes(figure));
        if (score <= 0 && !legacyTopic && !sameFigure) continue;
        matches[i].push({ id: b.id, score, legacyTopic, sameFigure });
        matches[j].push({ id: a.id, score, legacyTopic, sameFigure });
      }
    }
    for (const [i, q] of rows.entries()) {
      const sorted = matches[i].sort((a, b) =>
        Number(b.sameFigure || b.legacyTopic) - Number(a.sameFigure || a.legacyTopic) ||
        b.score - a.score || a.id.localeCompare(b.id));
      files.set(q.id, explain(q, sorted));
    }
  }
  return [...files.values()];
}
