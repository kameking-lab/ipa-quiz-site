import { classifyCandidate, normalizeExact, prepareCandidate } from "../candidates";
import { QuestionImages, findImagePairs } from "../image-candidates";
import { comparableAnswer, textGrams } from "../scoring";
import { similarityScores } from "../similarity";
import { pairKey } from "../stage-e";
import { statementKey } from "../v2/revised-data";
import { strictTextKey } from "../v2/repeats";
import { extractStatements, statementPairs, type Statement, type Truth } from "../v2/statements";
import type { GeneralCorpus } from "./corpus";
import { generalCombinationStatements } from "./combinations";

export interface CandidatePair {
  a: string;
  b: string;
  inputHashes: [string, string];
  sources: string[];
  statements: [string, string][];
}

export interface DiscoverOptions {
  topK?: number;
  answerGroupMax?: number;
}

// Rank distinct neighbouring questions, even when several choices match.
// Ties are resolved consistently by question ID.
class TopNeighbours {
  private readonly neighbours = new Map<string, Map<string, number>>();

  constructor(private readonly limit: number) {}

  private record(id: string, other: string, score: number) {
    const list = this.neighbours.get(id) ?? new Map<string, number>();
    if ((list.get(other) ?? -Infinity) >= score) return;
    list.set(other, score);
    if (list.size > this.limit) {
      const worst = [...list].sort(([a, x], [b, y]) => x - y || b.localeCompare(a, "en"))[0][0];
      list.delete(worst);
    }
    this.neighbours.set(id, list);
  }

  add(a: string, b: string, score: number) {
    this.record(a, b, score);
    this.record(b, a, score);
  }

  has(a: string, b: string) {
    return this.neighbours.get(a)?.has(b) || this.neighbours.get(b)?.has(a);
  }

  *pairs() {
    for (const [a, list] of this.neighbours) {
      for (const b of list.keys()) yield [a, b] as const;
    }
  }
}

// For the opt-in ranking, downweight standard wording using document
// frequency within a subject. The explanation also supplies search terms
// for questions that test the same concept with different phrasing.
function rankTextNeighbours(corpus: GeneralCorpus, top: TopNeighbours, from: number) {
  const subjects = new Map<string, GeneralCorpus["questions"]>();
  for (const q of corpus.questions) {
    const group = subjects.get(q.subject) ?? [];
    group.push(q);
    subjects.set(q.subject, group);
  }
  for (const questions of subjects.values()) {
    const features = questions.map(q => {
      const grams = new Map<string, number>();
      const add = (text: string, weight: number) => {
        for (const gram of textGrams(text)) grams.set(gram, Math.max(grams.get(gram) ?? 0, weight));
      };
      add(q.original, 1.2);
      add(q.conditions.join(" "), 1);
      add(q.answers.map(key => q.choices[key] ?? "").join(" "), 1.2);
      add(Object.values(q.choices).join(" "), 0.5);
      add(q.explanation ?? "", 1);
      return grams;
    });
    const postings = new Map<string, { position: number; weight: number }[]>();
    for (const [position, grams] of features.entries()) {
      for (const [gram, weight] of grams) {
        const list = postings.get(gram) ?? [];
        list.push({ position, weight });
        postings.set(gram, list);
      }
    }
    const norms = new Float64Array(questions.length);
    const idfSquared = new Map<string, number>();
    for (const [gram, list] of postings) {
      if (list.length > Math.max(questions.length * 0.35, 5)) continue;
      const idf = Math.log(1 + questions.length / list.length);
      idfSquared.set(gram, idf * idf);
      for (const { position, weight } of list) norms[position] += weight * weight * idf * idf;
    }
    const overlaps = new Float64Array(questions.length);
    for (const [i, q] of questions.entries()) {
      const touched: number[] = [];
      for (const [gram, weight] of features[i]) {
        const idf2 = idfSquared.get(gram);
        if (idf2 === undefined) continue;
        for (const other of postings.get(gram)!) {
          const j = other.position;
          if (j >= i) break;
          if (overlaps[j] === 0) touched.push(j);
          overlaps[j] += weight * other.weight * idf2;
        }
      }
      for (const j of touched) {
        const partner = questions[j];
        const similarity = overlaps[j] / Math.sqrt(norms[i] * norms[j]);
        overlaps[j] = 0;
        if (q.sitting.id !== partner.sitting.id && Math.max(q.sitting.year, partner.sitting.year) >= from &&
            similarity > 0.05) top.add(q.id, partner.id, similarity);
      }
    }
  }
}

export function statementsFor(corpus: GeneralCorpus, includeCombinations = false) {
  const truth = new Map<string, Map<string, Truth>>();
  const texts = new Map<string, string>();
  const statements: Statement[] = [];
  const combinations = new Set<string>();
  const rawById = new Map(corpus.rows.map(row => [row.question.id, row.question]));
  for (const q of corpus.questions) {
    const raw = rawById.get(q.id)!;
    const binary = prepareCandidate(raw).truth;
    const extracted = binary ? { combination: false, statements: [{
      id: JSON.stringify([q.id, statementKey]), questionId: q.id, key: statementKey,
      subject: q.subject, domain: q.domain, sitting: q.sitting.id, raw: q.original, text: q.original,
      truth: binary === "○" ? 1 as const : 0 as const, truthSource: "公式正答",
      context: q.figureRequired || q.conditions.length ? null : "",
    }] } : extractStatements(q);
    const extended = includeCombinations ? generalCombinationStatements(q) : [];
    const values = new Map<string, Truth>();
    const all = new Map(extracted.statements.map(s => [s.key, s]));
    for (const s of extended) all.set(s.key, s);
    for (const s of all.values()) {
      statements.push(s);
      texts.set(s.id, normalizeExact(s.text));
      values.set(s.key, s.truth);
    }
    truth.set(q.id, values);
    if (extracted.combination || extended.length) combinations.add(q.id);
  }
  return { statements, truth, texts, combinations };
}

export async function discoverCandidates(corpus: GeneralCorpus, root: string, options: DiscoverOptions = {}) {
  for (const [name, value] of Object.entries(options)) {
    if (value !== undefined && (!Number.isSafeInteger(value) || value < 1)) throw new Error(`${name}: 正の整数を指定してください`);
  }
  const byId = new Map(corpus.questions.map(q => [q.id, q]));
  const pairs = new Map<string, CandidatePair>();
  const from = corpus.y - 4;
  const eligible = (left: string, right: string) => {
    const x = byId.get(left)!;
    const y = byId.get(right)!;
    return x.id !== y.id && x.subject === y.subject && x.sitting.id !== y.sitting.id &&
      Math.max(x.sitting.year, y.sitting.year) >= from;
  };
  const add = (left: string, right: string, source: string, keys?: [string, string]) => {
    if (!eligible(left, right)) return;
    const key = pairKey(left, right);
    const [a, b] = JSON.parse(key) as [string, string];
    const pair = pairs.get(key) ?? { a, b, inputHashes: [byId.get(a)!.hash, byId.get(b)!.hash], sources: [], statements: [] };
    if (!pair.sources.includes(source)) pair.sources.push(source);
    if (keys) {
      const ordered: [string, string] = left === a ? keys : [keys[1], keys[0]];
      if (!pair.statements.some(([u, v]) => u === ordered[0] && v === ordered[1])) pair.statements.push(ordered);
    }
    pairs.set(key, pair);
  };
  // Nothing outside the window can contribute unless one endpoint is in it.
  if (!corpus.d5) return { pairs: [], figures: { references: [], missing: [], pairs: 0 } };
  if (options.topK === undefined) {
    const prepared = new Map(corpus.rows.map(row => [row.question.id, prepareCandidate(row.question)]));
    for (const { a, b, scores } of similarityScores(corpus.rows, from)) {
      const left = prepared.get(a.question.id)!;
      const right = prepared.get(b.question.id)!;
      const category = classifyCandidate("ap", left, right, scores);
      if (category !== "drop" || scores.questionScore >= 0.40) add(a.question.id, b.question.id, "本文・正答・全肢の類似");
    }
  } else {
    const textTop = new TopNeighbours(options.topK);
    rankTextNeighbours(corpus, textTop, from);
    for (const [a, b] of textTop.pairs()) add(a, b, "本文・正答・全肢の類似");
  }
  // These are search keys only. Identical strings or answers do not establish
  // a semantic match without the source comparison.
  const groups = new Map<string, { source: string; ids: string[] }>();
  const rawById = new Map(corpus.rows.map(row => [row.question.id, row.question]));
  for (const q of corpus.questions) {
    const exact = strictTextKey(q);
    const answer = comparableAnswer(rawById.get(q.id)!);
    const answerText = normalizeExact(answer.text);
    const keys = [exact && `全文:${exact}`, answer.status === "text" && answerText.length >= 2 && `正答:${answerText}`,
      ...(options.topK === undefined ? q.tags.filter(tag => tag.trim()).map(tag => `論点タグ:${tag}`) : [])];
    for (const value of keys) {
      if (!value) continue;
      const key = JSON.stringify([q.subject, value]);
      const source = value.startsWith("全文:") ? "原文・全肢・正答一致候補"
        : value.startsWith("正答:") ? "正答表現一致候補" : "論点タグ一致候補";
      const group = groups.get(key) ?? { source, ids: [] };
      group.ids.push(q.id);
      groups.set(key, group);
    }
  }
  for (const { source, ids } of groups.values()) {
    // Strict full-text matches are always kept, regardless of group size.
    if (source === "正答表現一致候補" && options.answerGroupMax !== undefined &&
        ids.length > options.answerGroupMax) continue;
    for (const [i, id] of ids.entries()) {
      for (let j = 0; j < i; j++) add(ids[j], id, source);
    }
  }
  const { statements } = statementsFor(corpus);
  const topics = new Map(corpus.questions.flatMap(q => q.tags[0] ? [[q.id, q.tags[0]] as const] : []));
  const extracted = statementPairs(statements, topics, []);
  const byStatement = new Map(statements.map(s => [s.id, s]));
  const statementEdges = [...extracted.candidates, ...extracted.decisions];
  const statementTop = options.topK === undefined ? undefined : new TopNeighbours(options.topK);
  if (statementTop) {
    for (const pair of statementEdges) {
      const a = byStatement.get(pair.a)!;
      const b = byStatement.get(pair.b)!;
      if (eligible(a.questionId, b.questionId)) statementTop.add(a.questionId, b.questionId, pair.similarity);
    }
  }
  for (const pair of statementEdges) {
    const a = byStatement.get(pair.a)!;
    const b = byStatement.get(pair.b)!;
    if (statementTop && !statementTop.has(a.questionId, b.questionId)) continue;
    add(a.questionId, b.questionId, "原記述類似", [a.key, b.key]);
  }
  const images = new QuestionImages(root);
  try {
    const result = await findImagePairs(corpus.rows, images, from);
    for (const pair of result.pairs.values()) add(corpus.rows[pair.a].question.id, corpus.rows[pair.b].question.id, `図候補:${pair.match}`);
    return {
      pairs: [...pairs.values()].sort((a, b) => a.a.localeCompare(b.a, "en") || a.b.localeCompare(b.b, "en"))
        .map(pair => ({ ...pair, sources: pair.sources.sort(), statements: pair.statements.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b), "en")) })),
      figures: { references: [...result.references].sort(), missing: [...result.missing].sort(), pairs: result.pairs.size },
    };
  } finally {
    images.close();
  }
}
