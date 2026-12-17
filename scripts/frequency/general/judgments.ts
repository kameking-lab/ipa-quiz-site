import { normalizeExact } from "../candidates";
import { pairKey } from "../stage-e";
import { buildRevisedData, collectMatches, type RejudgeDecision } from "../v2/revised-data";
import { frequencyLevels } from "../v2/levels";
import type { Truth } from "../v2/statements";
import { statementsFor, type CandidatePair } from "./candidates";
import type { GeneralCorpus } from "./corpus";
import { itemSearchSource } from "./item-search";
import { sourceSentences } from "./source-sentences";
import { generalCombinationStatements } from "./combinations";

type Verdict = { status: RejudgeDecision["status"]; reason: string };
export interface PairJudgment {
  a: string;
  b: string;
  inputHashes: [string, string];
  aRule: string;
  bRule: string;
  figureEvidence: string;
  A: Verdict;
  C: Verdict;
  B: (Verdict & { aKey: string; bKey: string; kind: "B-same" | "B-flip"; aTruth?: Truth; bTruth?: Truth;
    aText?: string; bText?: string })[];
}

/** The rows involved in a scoring error, including earlier rows that supplied conflicting evidence. */
export class JudgmentValidationError extends Error {
  constructor(message: string, readonly judgments: readonly PairJudgment[]) {
    super(message);
  }
}

export function mergeCandidateLedgers(
  basePairs: readonly CandidatePair[], baseJudgments: readonly PairJudgment[],
  extraPairs: readonly CandidatePair[], extraJudgments: readonly PairJudgment[],
) {
  const validate = (pairs: readonly CandidatePair[], judgments: readonly PairJudgment[]) => {
    const pending = new Set(pairs.map(pair => pairKey(pair.a, pair.b)));
    if (pending.size !== pairs.length) throw new Error("候補ペアが重複しています");
    for (const row of judgments) {
      if (!pending.delete(pairKey(row.a, row.b))) throw new Error("判定が候補台帳と不一致・重複");
    }
    if (pending.size) throw new Error(`未判定の候補 ${pending.size}組`);
  };
  validate(basePairs, baseJudgments);
  validate(extraPairs, extraJudgments);
  const pairs = [...basePairs, ...extraPairs];
  if (new Set(pairs.map(pair => pairKey(pair.a, pair.b))).size !== pairs.length) {
    throw new Error("既存候補と追加候補が重複しています");
  }
  return { pairs, judgments: [...baseJudgments, ...extraJudgments] };
}

// Some combination questions print Latin-letter statements in the stem or
// exclusively in the original figure. The shared extractor handles kana
// combinations. Recover the original key of a directly reviewed statement.
function reviewedCombinationText(q: GeneralCorpus["questions"][number], key: string, transcription?: string) {
  // Some original combination statements are printed only in the attached
  // image. In that case a reviewer supplies the exact printed text and truth.
  // Limit this fallback to labelled combination statements.
  if (q.figureRequired && q.figures.length && /(?:組[み合]わせ|組合せ|正誤|個数|いくつ)/u.test(q.original) &&
      /^(?:記述:)?[a-zA-Zアイウエオカキクケコイロハニホヘトチ①-⑩]$/u.test(key) && transcription?.trim()) {
    return normalizeExact(transcription);
  }
  if (!/^[a-z]$/u.test(key)) return;
  const choices = Object.values(q.choices).map(choice => normalizeExact(choice));
  if (!choices.length && q.figureRequired && q.figures.length && transcription?.trim()) {
    return normalizeExact(transcription);
  }
  if (!choices.length || !choices.every(choice => /^[a-z](?:[,、・][a-z])*$/u.test(choice)) ||
      !choices.some(choice => choice.split(/[,、・]/u).includes(key))) return;
  const markers = [...q.original.matchAll(/(?:^|\n)[ \t　]*([a-z])(?:[ \t　]*[:：.．][ \t　]*|[ \t　]+)/gu)];
  const position = markers.findIndex(marker => marker[1] === key);
  const marker = markers[position];
  const original = marker && q.original.slice(marker.index + marker[0].length, markers[position + 1]?.index).trim();
  if (original) return normalizeExact(original);
  if (q.figureRequired && q.figures.length && transcription?.trim()) return normalizeExact(transcription);
}

export function scoreJudgments(corpus: GeneralCorpus, pairs: readonly CandidatePair[], judgments: readonly PairJudgment[], source: string) {
  const questions = corpus.questions;
  const byId = new Map(questions.map(q => [q.id, q]));
  const pending = new Map(pairs.map(pair => [pairKey(pair.a, pair.b), pair]));
  if (pending.size !== pairs.length) throw new Error("候補ペアが重複しています");
  const includeCombinations = pairs.some(pair => pair.sources.includes(itemSearchSource));
  const { truth, texts, combinations } = statementsFor(corpus, includeCombinations);
  const extractedKeys = new Set(texts.keys());
  const manualTruth = new Map<string, { value: Truth; row: PairJudgment }>();
  const transcriptionRows = new Map<string, PairJudgment>();
  const judgmentsByPair = new Map<string, PairJudgment>();
  const topicNames = new Map<string, string>();
  const decisions: RejudgeDecision[] = [];
  const valid = (v: Verdict) => v && ["confirmed", "ambiguous", "reject"].includes(v.status) && typeof v.reason === "string" && v.reason.trim();
  for (const row of judgments) {
    const key = pairKey(row.a, row.b);
    const expected = pending.get(key);
    const a = byId.get(row.a);
    const b = byId.get(row.b);
    if (!expected || !a || !b || a.subject !== b.subject || a.sitting.id === b.sitting.id ||
        Math.max(a.sitting.year, b.sitting.year) < corpus.y - 4 || row.a !== expected.a || row.b !== expected.b ||
        JSON.stringify(row.inputHashes) !== JSON.stringify(expected.inputHashes) ||
        row.inputHashes[0] !== a.hash || row.inputHashes[1] !== b.hash ||
        !row.aRule?.trim() || !row.bRule?.trim() || !row.figureEvidence?.trim() ||
        !valid(row.A) || !valid(row.C) || !Array.isArray(row.B)) {
      throw new JudgmentValidationError(`判定または入力ハッシュ不正・重複: ${key}`, [row]);
    }
    pending.delete(key);
    judgmentsByPair.set(key, row);
    const base = { a: row.a, b: row.b };
    decisions.push({ ...base, kind: "A", ...row.A }, { ...base, kind: "C", ...row.C,
      reason: `${row.C.reason}。図表確認 ${row.figureEvidence}` });
    if (row.A.status === "confirmed") {
      if (!topicNames.has(a.id)) topicNames.set(a.id, row.aRule);
      if (!topicNames.has(b.id)) topicNames.set(b.id, row.bRule);
    }
    const covered = new Set<string>();
    for (const statement of row.B) {
      if (!valid(statement) || !["B-same", "B-flip"].includes(statement.kind)) throw new JudgmentValidationError(`肢の判定不正: ${key}`, [row]);
      const pair = JSON.stringify([statement.aKey, statement.bKey]);
      if (covered.has(pair)) throw new JudgmentValidationError(`肢の判定重複: ${key}/${pair}`, [row]);
      covered.add(pair);
      for (const [q, k, value, transcription] of [[a, statement.aKey, statement.aTruth, statement.aText],
        [b, statement.bKey, statement.bTruth, statement.bText]] as const) {
        const index = truth.get(q.id)!;
        const id = JSON.stringify([q.id, k]);
        const sentence = k.startsWith("文:") ? sourceSentences(q).find(s => s.key === k) : undefined;
        const combination = !index.has(k) && !Object.hasOwn(q.choices, k) ? generalCombinationStatements(q).find(s => s.key === k) : undefined;
        if (sentence) {
          const original = normalizeExact(sentence.text);
          if (transcription !== undefined && normalizeExact(transcription) !== original) throw new JudgmentValidationError(`本文の転記が不一致: ${id}`, [row]);
          texts.set(id, original);
          if (!index.has(k)) index.set(k, null);
        } else if (combination) {
          texts.set(id, normalizeExact(combination.text));
          index.set(k, combination.truth);
          combinations.add(q.id);
        } else if (!Object.hasOwn(q.choices, k) && (!index.has(k) || transcription !== undefined && (!includeCombinations || !extractedKeys.has(id)))) {
          const original = reviewedCombinationText(q, k, transcription);
          if (!original || value === undefined) throw new JudgmentValidationError(`存在しない原記述: ${q.id}/${k}`, [row]);
          if (texts.has(id) && texts.get(id) !== original) {
            const previous = transcriptionRows.get(id);
            throw new JudgmentValidationError(`原記述の転記が競合: ${id}`, previous ? [row, previous] : [row]);
          }
          if (!texts.has(id)) transcriptionRows.set(id, row);
          texts.set(id, original);
          combinations.add(q.id);
          index.set(k, value);
        }
        if (!texts.has(id) && Object.hasOwn(q.choices, k)) texts.set(id, normalizeExact(q.choices[k]));
        if (value !== undefined) {
          if (value !== null && value !== 0 && value !== 1) throw new JudgmentValidationError(`原記述の正誤不正: ${q.id}/${k}`, [row]);
          const previous = manualTruth.get(id);
          if (previous && previous.value !== value) throw new JudgmentValidationError(`原記述の正誤が競合: ${id}`, [row, previous.row]);
          if (!previous) manualTruth.set(id, { value, row });
          index.set(k, value);
        }
      }
      decisions.push({ ...base, aKey: statement.aKey, bKey: statement.bKey, kind: statement.kind,
        status: statement.status, reason: statement.reason });
    }
    for (const pair of expected.statements) {
      if (!covered.has(JSON.stringify(pair))) throw new JudgmentValidationError(`未判定の原記述: ${key}/${JSON.stringify(pair)}`, [row]);
    }
  }
  if (pending.size) throw new Error(`未判定の候補 ${pending.size}組: ${[...pending.keys()].slice(0, 3).join(" ")}`);
  // Validate against the final truth index, including any manual corrections.
  for (const d of decisions) {
    if (d.status === "reject" || !d.aKey || !d.bKey) continue;
    const aTruth = truth.get(d.a)?.get(d.aKey) ?? null;
    const bTruth = truth.get(d.b)?.get(d.bKey) ?? null;
    if (d.kind === "B-flip" ? aTruth === null || bTruth === null || aTruth === bTruth
      : aTruth !== null && bTruth !== null && aTruth !== bTruth) {
      const rows = [judgmentsByPair.get(pairKey(d.a, d.b))!];
      for (const id of [JSON.stringify([d.a, d.aKey]), JSON.stringify([d.b, d.bKey])]) {
        const correction = manualTruth.get(id);
        if (correction) rows.push(correction.row);
      }
      throw new JudgmentValidationError(`原記述の正誤と判定が矛盾: ${JSON.stringify(d)}`, rows);
    }
  }
  const collector = collectMatches(questions);
  const counts = collector.replaceWithRejudge(decisions, source, truth, texts);
  const result: ReturnType<typeof buildRevisedData> = questions.length ? buildRevisedData(questions, corpus.y, corpus.dAll, collector.byQuestion(), topicNames, truth, combinations) : {
    data: {
      v: 2, levelLabel: "この資格の中での出やすさ", y: corpus.y, d5: 0, dAll: 0,
      s: [], h: [], g: [], tg: [], names: [], u: [], f: [], k: 0, cuts: [], order: [], q: {},
    },
    audit: [],
    boundaries: { levelCount: 0, total: 0, distribution: [], zero: 0, zeroPercent: 0, bottomPercent: null,
      unlevelled: 0, gradedTotal: 0, uncertainMatches: 0, uncertainQuestions: 0 },
  };
  const subjectYears = new Map<string, Set<number>>();
  for (const q of questions) {
    if (q.sitting.year < corpus.y - 4) continue;
    const years = subjectYears.get(q.subject) ?? new Set<number>();
    years.add(q.sitting.year);
    subjectYears.set(q.subject, years);
  }
  const eligible = (subject: string) => (subjectYears.get(subject)?.size ?? 0) >= 2;
  const levels = frequencyLevels(result.audit.filter(row => eligible(row.subject)).map(row => row.points));
  result.data.k = levels.k;
  result.data.cuts = levels.cuts;
  for (const row of result.audit) {
    row.level = eligible(row.subject) ? levels.level(row.points) : null;
    result.data.q[row.questionId].l = row.level;
  }
  // Ineligible subjects must not affect the qualification-wide rank cuts.
  // Preserve the score order within graded and ungraded questions.
  result.audit.sort((a, b) => Number(a.level === null) - Number(b.level === null));
  result.data.order = result.audit.map(row => row.questionId);
  const groups = new Map<number | null, { min: number; max: number; count: number }>();
  for (const { level, points } of result.audit) {
    const group = groups.get(level) ?? { min: points, max: points, count: 0 };
    group.min = Math.min(group.min, points);
    group.max = Math.max(group.max, points);
    group.count++;
    groups.set(level, group);
  }
  const distribution = [...groups].map(([level, group]) => ({ level, ...group,
    percent: Math.round(10000 * group.count / result.audit.length) / 100 }));
  const unlevelled = groups.get(null)?.count ?? 0;
  Object.assign(result.boundaries, { levelCount: levels.k, distribution,
    bottomPercent: distribution.filter(row => row.level !== null).at(-1)?.percent ?? null,
    unlevelled, gradedTotal: result.audit.length - unlevelled });
  // A level can also be absent when the minimum stage size cannot be met.
  // Suppress display material for every such row.
  const auditById = new Map(result.audit.map(item => [item.questionId, item]));
  for (const [id, row] of Object.entries(result.data.q)) {
    if (row.l !== null) continue;
    row.b = [];
    row.display = { choices: {}, evidence: undefined };
    const audit = auditById.get(id)!;
    audit.display = row.display;
  }
  return { ...result, counts, topicNames };
}
