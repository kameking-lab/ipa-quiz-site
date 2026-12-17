import { pairKey } from "../stage-e";
import type { PilotQuestion } from "./corpus";
import { annualWeight, frequencyLevels, occurrenceWeight } from "./levels";
import type { Truth } from "./statements";

type End = { id: string; key?: string };
export type MatchKind = "A" | "B-exact" | "B-variant" | "B-flip" | "B-family" | "C";
type Material = "A" | "B" | "C";
export type Confidence = 0.5 | 1;
export const statementKey = "stem";
type Provenance = "existing-confirmed" | "existing-ambiguous" | "judge-confirmed" | "judge-ambiguous" |
  "rejudge-confirmed" | "rejudge-ambiguous";

export interface JudgeDecision {
  a: string;
  b: string;
  kind: "A" | "B-same" | "B-flip" | "C";
  aKey?: string;
  bKey?: string;
  status: "confirmed" | "ambiguous";
  reason: string;
}

export type RejudgeDecision = Omit<JudgeDecision, "status"> & {
  status: JudgeDecision["status"] | "reject";
};

type MatchPair = { a: End; b: End; kind: MatchKind; weight: Confidence; source: string;
  provenance: Provenance; reason?: string };

export interface Match {
  partnerId: string;
  kind: MatchKind;
  weight: Confidence;
  key?: string;
  partnerKey?: string;
  source: string;
  provenance: Provenance;
  reason?: string;
}

export function collectMatches(questions: readonly PilotQuestion[]) {
  const byId = new Map(questions.map(q => [q.id, q]));
  const pairs = new Map<string, MatchPair>();
  const rejected = new Map<string, string>();
  const family = (kind: MatchKind): Material => kind.startsWith("B-") ? "B" : kind as "A" | "C";
  const index = (kind: MatchKind, a: End, b: End) => family(kind) +
    pairKey(JSON.stringify([a.id, family(kind) === "B" ? a.key : undefined]),
      JSON.stringify([b.id, family(kind) === "B" ? b.key : undefined]));
  function reject(kind: MatchKind, a: End, b: End, source: string) {
    rejected.set(index(kind, a, b), source);
  }
  function set(kind: MatchKind, a: End, b: End, weight: number, source: string) {
    const left = byId.get(a.id);
    const right = byId.get(b.id);
    if (!left || !right) throw new Error(`一致の参照先が見つかりません: ${a.id} / ${b.id}`);
    if (left.subject !== right.subject) throw new Error(`科目をまたぐ一致: ${a.id} / ${b.id}`);
    if (left.id === right.id || left.sitting.id === right.sitting.id) return;
    const key = index(kind, a, b);
    if (weight === 0) {
      pairs.delete(key);
      reject(kind, a, b, source);
    } else if (weight === 0.5 || weight === 1) {
      pairs.set(key, { a, b, kind, weight, source, provenance: weight === 1 ? "existing-confirmed" : "existing-ambiguous" });
      rejected.delete(key);
    } else throw new Error(`不正な一致の重み: ${weight}`);
  }
  function mergeJudge(decisions: readonly JudgeDecision[], source: string, truth: Map<string, Map<string, Truth>>,
    statements: ReadonlyMap<string, string>) {
    const conflicts: (JudgeDecision & { existing: string })[] = [];
    let redundant = 0;
    let confirmed = 0;
    let ambiguous = 0;
    const seen = new Set<string>();
    for (const decision of decisions) {
      const { a: aId, b: bId, aKey, bKey, status, reason } = decision;
      const a = { id: aId, key: aKey };
      const b = { id: bId, key: bKey };
      const left = byId.get(aId);
      const right = byId.get(bId);
      if (!left || !right || left.subject !== right.subject || left.sitting.id === right.sitting.id ||
          !["A", "B-same", "B-flip", "C"].includes(decision.kind) ||
          !["confirmed", "ambiguous"].includes(status) || !reason?.trim()) {
        throw new Error(`judgeの不正な判定: ${JSON.stringify(decision)}`);
      }
      const isStatement = decision.kind.startsWith("B-");
      if (isStatement !== Boolean(aKey && bKey) || (!isStatement && (aKey || bKey))) {
        throw new Error(`judgeの肢キーが不正: ${JSON.stringify(decision)}`);
      }
      const aText = statements.get(JSON.stringify([aId, aKey]));
      const bText = statements.get(JSON.stringify([bId, bKey]));
      const kind: MatchKind = decision.kind === "B-same" ?
        (aText && aText === bText ? "B-exact" : "B-variant") : decision.kind;
      const key = index(kind, a, b);
      if (seen.has(key)) throw new Error(`judgeの重複判定: ${key}`);
      seen.add(key);
      const prior = pairs.get(key);
      if (prior?.weight === 1) {
        const sameRelation = prior.kind === kind ||
          ([prior.kind, kind].every(value => value === "B-exact" || value === "B-variant"));
        if (sameRelation) redundant++;
        else conflicts.push({ ...decision, existing: `${prior.kind}: ${prior.source}` });
        continue;
      }
      if (rejected.has(key)) {
        conflicts.push({ ...decision, existing: `否定判定: ${rejected.get(key)}` });
        continue;
      }
      const aTruth = aKey ? truth.get(aId)?.get(aKey) : undefined;
      const bTruth = bKey ? truth.get(bId)?.get(bKey) : undefined;
      if (isStatement && aTruth != null && bTruth != null &&
          (aTruth === bTruth) === (kind === "B-flip")) {
        conflicts.push({ ...decision, existing: `既存の原記述の正誤: ${aTruth} / ${bTruth}` });
        continue;
      }
      if (aKey && bKey) {
        for (const [q, statement] of [[left, aKey], [right, bKey]] as const) {
          const values = truth.get(q.id)!;
          if (!values.has(statement)) {
            if (!Object.hasOwn(q.choices, statement)) throw new Error(`judgeの肢が原文にありません: ${q.id} / ${statement}`);
            values.set(statement, null);
          }
        }
      }
      const weight = status === "confirmed" ? 1 : 0.5;
      pairs.set(key, { a, b, kind, weight, source, reason,
        provenance: status === "confirmed" ? "judge-confirmed" : "judge-ambiguous" });
      if (status === "confirmed") confirmed++;
      else ambiguous++;
    }
    return { total: decisions.length, confirmed, ambiguous, redundant, conflictCount: conflicts.length, conflicts };
  }
  function replaceWithRejudge(decisions: readonly RejudgeDecision[], source: string,
    truth: Map<string, Map<string, Truth>>, statements: ReadonlyMap<string, string>) {
    const replacements = new Map<string, MatchPair>();
    const seen = new Set<string>();
    const missingTruth: End[] = [];
    const counts = { total: decisions.length, confirmed: 0, ambiguous: 0, reject: 0 };
    for (const decision of decisions) {
      const { a: aId, b: bId, status, reason } = decision;
      const a = { id: aId, key: decision.aKey || undefined };
      const b = { id: bId, key: decision.bKey || undefined };
      const left = byId.get(aId);
      const right = byId.get(bId);
      const isStatement = decision.kind.startsWith("B-");
      if (!left || !right || left.subject !== right.subject || left.sitting.id === right.sitting.id ||
          !["A", "B-same", "B-flip", "C"].includes(decision.kind) ||
          !["confirmed", "ambiguous", "reject"].includes(status) || !reason?.trim() ||
          isStatement !== Boolean(a.key && b.key) || (!isStatement && (a.key || b.key))) {
        throw new Error(`rejudgeの不正な判定: ${JSON.stringify(decision)}`);
      }
      const aText = statements.get(JSON.stringify([aId, a.key]));
      const bText = statements.get(JSON.stringify([bId, b.key]));
      const kind: MatchKind = decision.kind === "B-same" ?
        (aText && aText === bText ? "B-exact" : "B-variant") : decision.kind;
      const key = index(kind, a, b);
      // B-same の棄却と B-flip の採用は同じ肢の組に共存できる。
      const decisionKey = decision.kind + key;
      if (seen.has(decisionKey)) throw new Error(`rejudgeの重複判定: ${decisionKey}`);
      seen.add(decisionKey);
      counts[status]++;
      if (status === "reject") continue;
      if (replacements.has(key)) throw new Error(`rejudgeの一致種別が競合: ${key}`);
      for (const [q, end] of [[left, a], [right, b]] as const) {
        if (!end.key || truth.get(q.id)?.has(end.key)) continue;
        if (!Object.hasOwn(q.choices, end.key)) {
          throw new Error(`rejudgeの肢が原文にありません: ${q.id} / ${end.key}`);
        }
        missingTruth.push(end);
      }
      replacements.set(key, { a, b, kind, weight: status === "confirmed" ? 1 : 0.5, source, reason,
        provenance: status === "confirmed" ? "rejudge-confirmed" : "rejudge-ambiguous" });
    }
    pairs.clear();
    rejected.clear();
    for (const [key, pair] of replacements) pairs.set(key, pair);
    for (const { id, key } of missingTruth) truth.get(id)!.set(key!, null);
    return counts;
  }
  function byQuestion() {
    const result = new Map(questions.map(q => [q.id, [] as Match[]]));
    for (const { a, b, kind, weight, source, provenance, reason } of pairs.values()) {
      const add = (left: End, right: End) => result.get(left.id)!.push({
        partnerId: right.id, kind, weight, key: left.key, partnerKey: right.key, source, provenance, reason,
      });
      add(a, b);
      add(b, a);
    }
    return result;
  }
  return { set, reject, mergeJudge, replaceWithRejudge, byQuestion };
}

const subjectOrder = ["産業安全一般", "産業安全関係法令", "keikaku", "kankyo-setsubi", "houki",
  "kozo", "sekou", "gakka-I", "gakka-II", "gakka-III", "gakka-IV", "gakka", "am"];
const subjectLabels: Record<string, string> = {
  "gakka-I": "学科Ⅰ", "gakka-II": "学科Ⅱ", "gakka-III": "学科Ⅲ", "gakka-IV": "学科Ⅳ", gakka: "学科",
  am: "午前", keikaku: "計画", "kankyo-setsubi": "環境・設備", houki: "法規", kozo: "構造", sekou: "施工",
};
const isoDate = /^\d{4}-\d{2}-\d{2}$/u;
const roundOrder: Record<string, number> = {
  round1: 1, "第1回": 1, first: 1, spring: 1, round2: 2, "第2回": 2, second: 2, autumn: 2,
  round3: 3, "第3回": 3, special: 0,
};
const roundedPercent = (count: number, total: number) => Number((100 * count / total).toFixed(2));

function table<T>() {
  const rows: T[] = [];
  const indices = new Map<string, number>();
  function index(item: T) {
    const key = JSON.stringify(item);
    const known = indices.get(key);
    if (known !== undefined) return known;
    rows.push(item);
    indices.set(key, rows.length - 1);
    return rows.length - 1;
  }
  return { rows, index };
}

export function buildRevisedData(
  questions: readonly PilotQuestion[], y: number, dAll: number, matches: ReadonlyMap<string, Match[]>,
  topicNames: ReadonlyMap<string, string>, truth: ReadonlyMap<string, ReadonlyMap<string, Truth>>,
  combinations: ReadonlySet<string>,
) {
  if (!questions.length) throw new Error("頻出度対象の問題がありません");
  const byId = new Map(questions.map(q => [q.id, q]));
  if (byId.size !== questions.length) throw new Error("問題IDが重複しています");
  const sittings = new Map<string, [number, string, string | null, number]>();
  for (const { sitting, date } of questions) {
    const validDate = isoDate.test(date) ? date : null;
    const order = roundOrder[sitting.id.split("/").at(-1)!] ?? 0;
    const defaultRow: [number, string, string | null, number] = [sitting.year, sitting.label, null, order];
    const row = sittings.get(sitting.id) ?? defaultRow;
    if (validDate && (!row[2] || row[2] < validDate)) row[2] = validDate;
    sittings.set(sitting.id, row);
  }
  const incompleteYears = new Set([...sittings.values()].filter(row => !row[2]).map(row => row[0]));
  type SittingRow = typeof sittings extends Map<string, infer T> ? T : never;
  const newestFirst = (a: SittingRow, b: SittingRow) => b[0] - a[0] ||
    (incompleteYears.has(a[0]) ? b[3] - a[3] : (b[2] ?? "").localeCompare(a[2] ?? ""));
  const sittingRows = [...sittings].sort(([a, x], [b, z]) => newestFirst(z, x) || a.localeCompare(b, "en"));
  const s = sittingRows.map(([, row]) => row);
  const sittingIndex = new Map(sittingRows.map(([id], i) => [id, i]));
  const weights = s.map(([year]) => annualWeight(y, year));
  const siOf = (id: string) => sittingIndex.get(byId.get(id)!.sitting.id)!;
  const subjects = [...new Set(questions.map(q => q.subject))]
    .sort((a, b) => subjectOrder.indexOf(a) - subjectOrder.indexOf(b) || a.localeCompare(b, "en"));
  const unique = (items: number[]) => [...new Set(items)].sort((a, b) => a - b);
  const h = subjects.map(subject => [subject, unique(questions.filter(q => q.subject === subject)
    .map(q => siOf(q.id)))] as const);
  const denominators = h.map(([, runs]) => runs.reduce((sum, i) => sum + weights[i], 0));
  const compare = (a: PilotQuestion, b: PilotQuestion) =>
    newestFirst(s[siOf(a.id)], s[siOf(b.id)]) || siOf(b.id) - siOf(a.id) ||
    subjects.indexOf(a.subject) - subjects.indexOf(b.subject) || a.number - b.number || a.id.localeCompare(b.id, "en");
  const g = table<[number[], string[]]>();
  const tg = table<[string, number[], string[]]>();
  const u = table<number[]>();
  const f = table<[number, Truth][]>();

  const rows = questions.map(q => {
    const si = siOf(q.id);
    const subject = subjects.indexOf(q.subject);
    const all = [...(matches.get(q.id) ?? [])].sort((a, b) =>
      compare(byId.get(a.partnerId)!, byId.get(b.partnerId)!) || a.kind.localeCompare(b.kind, "en") ||
      (a.key ?? "").localeCompare(b.key ?? "", "ja") || (a.partnerKey ?? "").localeCompare(b.partnerKey ?? "", "ja"));
    const inWindow = (match: Match) => weights[siOf(match.partnerId)] > 0;
    const minimumRuns = weights[si] > 0 ? 2 : 1;
    const weight = (items: Match[]) => occurrenceWeight(
      [si, ...items.filter(item => item.weight === 1).map(item => siOf(item.partnerId))], weights,
      items.filter(item => item.weight === 0.5).map(item => siOf(item.partnerId)),
      minimumRuns,
    );
    const confirmed = (items: Match[]) => items.filter(item => item.weight === 1 && inWindow(item));
    const indices = (items: Match[]) => unique([si, ...items.map(item => siOf(item.partnerId))]);
    const displayIndices = (items: Match[]) => indices(items).filter(i => weights[i] > 0);
    const a = all.filter(item => item.kind === "A");
    const c = all.filter(item => item.kind === "C");
    const statements = truth.get(q.id) ?? new Map<string, Truth>();
    const choiceRows = [...statements].flatMap(([key, verdict]) => {
      const items = all.filter(item => item.kind.startsWith("B-") && item.key === key);
      if (!items.length) return [];
      const certain = confirmed(items);
      const exact = certain.filter(item => item.kind === "B-exact");
      const partner = certain.find(item => item.kind !== "B-family");
      const same = displayIndices(exact).length;
      const judgments = displayIndices(certain).length;
      const bySitting = new Map<number, Set<Truth>>();
      const add = (round: number, value: Truth) => {
        const set = bySitting.get(round) ?? new Set();
        set.add(value);
        bySitting.set(round, set);
      };
      add(si, verdict);
      for (const match of certain) add(siOf(match.partnerId), truth.get(match.partnerId)?.get(match.partnerKey!) ?? null);
      const truthRows = [...bySitting].sort(([a], [b]) => a - b)
        .flatMap(([round, values]) => [...values].sort((a, b) => (a ?? -1) - (b ?? -1)).map(value => [round, value] as [number, Truth]));
      const flip = certain.some(item => item.kind === "B-flip");
      const knownTruth = truthRows.filter(([i]) => weights[i] > 0);
      const counts = knownTruth.some(([, value]) => value === null) ? undefined : {
        yes: knownTruth.filter(([, value]) => value === 1).length,
        no: knownTruth.filter(([, value]) => value === 0).length,
      };
      const label = flip || certain.some(item => item.kind === "B-family") ? "同じ判断" : "同じ記述";
      const countLine = `${label}が${judgments}回${flip ? "・正誤の反転あり" : ""}`;
      const truthLine = counts ? [counts.yes ? `○${counts.yes}回` : "", counts.no ? `×${counts.no}回` : ""]
        .filter(Boolean).join("・") : "";
      const choice = certain.length && judgments >= minimumRuns ? { same, judgments, flip, truth: counts,
        line: truthLine ? `${countLine}　${truthLine}` : countLine } : undefined;
      return { key, verdict, items, weight: weight(items), confirmedWeight: weight(certain), partner, choice,
        b: choice ? [key, u.index(indices(exact)), f.index(truthRows), verdict] as const : undefined };
    });
    const D = denominators[subject];
    const parts = { A: weight(a), B: Math.max(0, ...choiceRows.map(row => row.weight)), C: weight(c), D };
    const p = D ? Math.round((100 * parts.A + 200 * parts.B + 400 * parts.C) / D) : 0;
    const scored = new Set<Match>();
    function markScored(items: Match[], sum: number) {
      if (!sum) return;
      const strongest = new Map<number, Confidence>();
      for (const item of items) {
        const round = siOf(item.partnerId);
        if (inWindow(item)) strongest.set(round, Math.max(strongest.get(round) ?? 0, item.weight) as Confidence);
      }
      for (const item of items) {
        if (item.weight === strongest.get(siOf(item.partnerId))) scored.add(item);
      }
    }
    markScored(a, parts.A);
    markScored(c, parts.C);
    for (const row of choiceRows) if (row.weight === parts.B) markScored(row.items, parts.B);
    const aSure = confirmed(a);
    const cSure = confirmed(c);
    const repeatGroup = g.index([indices(cSure), [q.id, ...cSure.map(item => item.partnerId)].sort()]);
    const topic = topicNames.get(q.id) ?? "同じ論点";
    const topicGroup = tg.index([topic, indices(aSure), [q.id, ...aSure.map(item => item.partnerId)].sort()]);
    const labelKey = (question: PilotQuestion, key: string) => question.choiceLabels[key] || key;
    const cite = (match: Match) => {
      const partner = byId.get(match.partnerId)!;
      const section = subjectLabels[partner.subject] ?? partner.subject;
      return { text: `${partner.sitting.label} ${section} 問${partner.number}`, href: partner.href, questionId: partner.id };
    };
    const bestChoice = [...choiceRows].sort((a, b) => b.confirmedWeight - a.confirmedWeight)
      .find(row => row.choice && row.partner);
    const evidence = (() => {
      const repeat = cSure[0];
      if (repeat && displayIndices(cSure).length >= minimumRuns) {
        const source = cite(repeat);
        return { line: `${source.text}と同じ問題（再出題）`, source };
      }
      if (bestChoice?.partner) {
        const partner = bestChoice.partner;
        const source = cite(partner);
        const statementLabel = (question: PilotQuestion, k: string) => k.startsWith("文:") ? `本文の記述${k.slice(2)}` : `肢${labelKey(question, k)}`;
        const key = bestChoice.key === statementKey ? "この記述" : statementLabel(q, bestChoice.key);
        const other = statementLabel(byId.get(partner.partnerId)!, partner.partnerKey!);
        const text = partner.partnerKey === statementKey ? source.text : `${source.text} ${other}`;
        const line = partner.kind === "B-flip" ? `${key}は${text}と正誤が反転` :
          `${key}と同じ記述を${text}でも確認${partner.kind === "B-variant" ? "（表現違い）" : ""}`;
        return { line, source };
      }
      if (aSure.length && displayIndices(aSure).length >= minimumRuns) {
        const source = cite(aSure[0]);
        return { line: `${source.text}と同じ論点`, source };
      }
    })();
    const display = {
      evidence,
      choices: Object.fromEntries(choiceRows.flatMap(row => row.choice ? [[row.key, row.choice] as const] : [])),
    };
    const b = choiceRows.flatMap(row => row.b ? [row.b] : []);
    return { question: q, parts, all: all.map(item => ({ ...item, scored: scored.has(item) })), display, p, si, h: subject, g: repeatGroup, tg: topicGroup, b,
      bKind: combinations.has(q.id) ? "combination" as const : undefined };
  }).sort((a, b) => b.p - a.p || compare(a.question, b.question));
  const d5 = new Set(s.filter((_, i) => weights[i] > 0).map(row => row[0])).size;
  const zero = rows.filter(row => row.p === 0).length;
  const omitZero = zero * 2 >= rows.length;
  const levels = frequencyLevels(d5 >= 2 ? rows.map(row => row.p) : []);
  for (const row of rows) {
    if (d5 < 2 || (omitZero && row.p === 0)) {
      row.display = { evidence: undefined, choices: {} };
      row.b = [];
    }
  }
  const data = {
    v: 2, levelLabel: "この資格の中での出やすさ", y, d5, dAll, s, h, g: g.rows.map(row => row[0]), tg: tg.rows.map(row => row[1]),
    names: tg.rows.map(row => row[0]), u: u.rows, f: f.rows, k: levels.k, cuts: levels.cuts,
    order: rows.map(row => row.question.id),
    q: Object.fromEntries(rows.map(({ question, si, h, g, tg, p, b, bKind, display }) =>
      [question.id, { si, h, g, tg, p, l: levels.level(p), b, bKind, display }])),
  };
  const audit = rows.map(({ question, parts, all, display, p }) => ({
    questionId: question.id, sitting: question.sitting, subject: question.subject, number: question.number,
    points: p, level: levels.level(p), weightedSums: parts,
    scoringSources: [...new Set(all.filter(item => item.scored).map(item => item.provenance))].sort(),
    confirmed: all.filter(item => item.weight === 1), uncertain: all.filter(item => item.weight === 0.5), display,
  }));
  const counts = new Map<number | null, { min: number; max: number; count: number }>();
  for (const { level, points } of audit) {
    const group = counts.get(level) ?? { min: points, max: points, count: 0 };
    group.min = Math.min(group.min, points);
    group.max = Math.max(group.max, points);
    group.count++;
    counts.set(level, group);
  }
  const distribution = [...counts].map(([level, group]) => ({
    level, ...group, percent: roundedPercent(group.count, rows.length),
  }));
  const bottom = distribution.filter(row => row.level !== null).at(-1);
  return { data, audit, boundaries: {
    levelCount: levels.k, total: rows.length, distribution, zero, zeroPercent: roundedPercent(zero, rows.length),
    bottomPercent: bottom?.percent ?? null,
    unlevelled: audit.filter(row => row.level === null).length,
    gradedTotal: audit.filter(row => row.level !== null).length,
    uncertainMatches: audit.reduce((sum, row) => sum + row.uncertain.length, 0) / 2,
    uncertainQuestions: audit.filter(row => row.uncertain.length).length,
  } };
}
