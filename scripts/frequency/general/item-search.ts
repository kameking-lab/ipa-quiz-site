import type { PilotQuestion } from "../v2/corpus";
import { extractStatements } from "../v2/statements";
import { generalCombinationStatements } from "./combinations";
import type { CandidatePair } from "./candidates";
import { pairKey } from "../stage-e";
import { sourceSentences } from "./source-sentences";

export const itemSearchSource = "項目検索:IDF2-3gram";
export type ItemSearchRecord = { prepared: PilotQuestion; original: { imageAltTexts?: string[] } };
export type RankedItemPair = { pair: CandidatePair; rank: number };

export function itemGrams(text: string): Set<string> {
  const normalized = text.normalize("NFKC").toLowerCase().replace(/[^a-z0-9ぁ-んァ-ヶー一-龥々]+/gu, "");
  const grams = new Set<string>();
  for (let i = 0; i < normalized.length - 1; i++) {
    grams.add(normalized.slice(i, i + 2));
    if (i + 2 < normalized.length) grams.add(normalized.slice(i, i + 3));
  }
  return grams;
}

// Identical items share a ranking; all names remain available for review.
export type ItemRanking = { keys: string[]; partners: [id: string, keys: string[], similarity: number][] };
export type QuestionRanking = { questionId: string; items: ItemRanking[] };

function fields(record: ItemSearchRecord, review: boolean) {
  const q = record.prepared;
  const stem = [q.original, ...q.conditions].join(" ");
  const all = [stem, ...Object.values(q.choices)].join(" ");
  const ex = [q.explanation, ...Object.values(q.choiceExplanations), ...(record.original.imageAltTexts ?? [])].join(" ");
  const ans = q.answers.map(key => q.choices[key] ?? key).join(" ");
  const legacy = extractStatements(q);
  const combination = generalCombinationStatements(q, legacy);
  const originalStatements = combination.length ? combination : legacy.statements;
  const statementKeys = new Set(originalStatements.map(s => s.key));
  const items = new Map<string, { grams: Set<string>; keys: string[]; names: string[] }>();
  const add = (text: string, name: string, key?: string) => {
    const grams = itemGrams(text);
    if (!review && grams.size < 3) return;
    // Repeated text (e.g. single-sentence stems) should occupy one item.
    const signature = [...grams].sort().join("\0");
    const item = items.get(signature) ?? { grams, keys: [], names: [] };
    if (key && !item.keys.includes(key)) item.keys.push(key);
    if (!item.names.includes(name)) item.names.push(name);
    items.set(signature, item);
  };
  add(all, "all");
  add(stem, "stem");
  add(ans, "answer");
  add(ex, "explanation-all");
  add(q.explanation, "explanation");
  for (const [key, text] of Object.entries(q.choices)) add(text, `choice:${key}`, !combination.length && !legacy.combination && statementKeys.has(key) ? key : undefined);
  if (review) {
    for (const { key, text } of sourceSentences(q)) add(text, key);
  } else {
    for (const [i, text] of q.original.split(/[。\n]/u).entries()) if (text.length > 16) add(text, `文:${i + 1}`);
  }
  for (const statement of originalStatements) add(statement.text, `statement:${statement.key}`, statement.key);
  return { document: itemGrams(all + ex), items: [...items.values()], combination: combination.length > 0 };
}

/**
 * The audit searches each item against the items of questions in the recent
 * five-year window, including queries from earlier sittings. Rank distinct
 * partner questions by their best item overlap for each query item.
 * The union of all nominations is a ledger of unordered additional pairs.
 */
export function rankItemCandidates(records: readonly ItemSearchRecord[], year: number,
  existing: readonly CandidatePair[], topN: number, emit?: (row: QuestionRanking) => void) {
  if (!Number.isSafeInteger(topN) || topN < 1) throw new Error("item-search: 正の整数を指定してください");
  const known = new Map<string, Set<string>>();
  for (const { a, b } of existing) {
    for (const [left, right] of [[a, b], [b, a]]) {
      const set = known.get(left) ?? new Set<string>();
      set.add(right);
      known.set(left, set);
    }
  }
  const groups = new Map<string, ItemSearchRecord[]>();
  for (const record of records) {
    const group = groups.get(record.prepared.subject) ?? [];
    group.push(record);
    groups.set(record.prepared.subject, group);
  }
  const ranked: RankedItemPair[] = [];
  let combinations = 0;
  for (const group of groups.values()) {
    const features = group.map(record => fields(record, Boolean(emit)));
    combinations += features.filter(f => f.combination).length;
    const window = group.map(({ prepared: q }, i) => q.sitting.year >= year - 4 ? i : -1).filter(i => i >= 0);
    if (!window.length) continue;
    if (!emit && new Set(group.map(r => r.prepared.sitting.id)).size < 2) continue;
    const df = new Map<string, number>();
    for (const i of window) for (const gram of features[i].document) df.set(gram, (df.get(gram) ?? 0) + 1);
    const weights = new Map<string, number>();
    const weight = (gram: string) => {
      let w = weights.get(gram);
      if (w === undefined) {
        w = Math.log((window.length + 2) / ((df.get(gram) ?? 0) + 1)) ** 1.4;
        weights.set(gram, w);
      }
      return w;
    };
    const postings = new Map<string, number[]>();
    const targets: { question: number; keys: string[]; names: string[]; inverseNorm: number }[] = [];
    const norm = (grams: Set<string>) => Math.sqrt([...grams].reduce((sum, g) => sum + weight(g), 0));
    for (const i of window) {
      for (const item of features[i].items) {
        if (!item.grams.size) continue;
        const j = targets.length;
        targets.push({ question: i, keys: item.keys, names: item.names, inverseNorm: 1 / norm(item.grams) });
        for (const gram of item.grams) {
          const list = postings.get(gram) ?? [];
          list.push(j);
          postings.set(gram, list);
        }
      }
    }
    const targetQuestions = Int32Array.from(targets, target => target.question);
    const targetNorms = Float64Array.from(targets, target => target.inverseNorm);
    const tieRanks = new Int32Array(group.length);
    [...group.keys()].sort((a, b) => group[a].prepared.id.localeCompare(group[b].prepared.id, "en"))
      .forEach((index, rank) => { tieRanks[index] = rank; });
    const overlaps = new Float64Array(targets.length);
    const bestScores = new Float64Array(group.length);
    const bestItems = new Int32Array(group.length);
    const eligible = new Uint8Array(group.length);
    const pairs = new Map<number, RankedItemPair>();
    const partners: number[] = [];
    for (const [i, feature] of features.entries()) {
      const q = group[i].prepared;
      if (emit && q.sitting.year < year - 4) continue;
      const row: QuestionRanking = { questionId: q.id, items: [] };
      const already = known.get(q.id);
      for (const j of window) {
        const other = group[j].prepared;
        eligible[j] = Number(q.sitting.id !== other.sitting.id && !already?.has(other.id));
      }
      for (const item of feature.items) {
        partners.length = 0;
        const itemRanking: ItemRanking = { keys: item.names, partners: [] };
        if (emit) row.items.push(itemRanking);
        for (const gram of item.grams) {
          const list = postings.get(gram);
          if (!list) continue;
          const w = weight(gram);
          for (let k = 0; k < list.length; k++) overlaps[list[k]] += w;
        }
        for (let j = 0; j < overlaps.length; j++) {
          const overlap = overlaps[j];
          if (!overlap) continue;
          overlaps[j] = 0;
          const k = targetQuestions[j];
          if (!eligible[k]) continue;
          const score = overlap * targetNorms[j];
          if (bestScores[k] === 0) partners.push(k);
          if (score > bestScores[k] || (score === bestScores[k] && targets[j].keys.length > targets[bestItems[k]].keys.length)) {
            bestScores[k] = score;
            bestItems[k] = j;
          }
        }
        // The query norm is constant for this ranking. Omit its common factor.
        partners.sort((a, b) => bestScores[b] - bestScores[a] || tieRanks[a] - tieRanks[b]);
        const queryNorm = emit ? norm(item.grams) : 1;
        for (let pos = 0; pos < Math.min(topN, partners.length); pos++) {
          const j = partners[pos];
          const other = group[j].prepared;
          if (emit) {
            itemRanking.partners.push([other.id, targets[bestItems[j]].names, Number(Math.min(1, bestScores[j] / queryNorm).toFixed(6))]);
            continue;
          }
          const rank = pos + 1;
          const key = Math.min(i, j) * group.length + Math.max(i, j);
          let entry = pairs.get(key);
          if (!entry) {
            const [a, b] = JSON.parse(pairKey(q.id, other.id)) as [string, string];
            const inputHashes: [string, string] = q.id === a ? [q.hash, other.hash] : [other.hash, q.hash];
            entry = { rank, pair: { a, b, inputHashes, sources: [itemSearchSource], statements: [] } };
            pairs.set(key, entry);
          }
          entry.rank = Math.min(rank, entry.rank);
          // Record the original statement keys whenever both items refer to
          // statements, including printed combination statements.
          for (const left of item.keys) for (const right of targets[bestItems[j]].keys) {
            const ordered: [string, string] = q.id === entry.pair.a ? [left, right] : [right, left];
            if (!entry.pair.statements.some(([a, b]) => a === ordered[0] && b === ordered[1])) entry.pair.statements.push(ordered);
          }
        }
        for (const j of partners) bestScores[j] = 0;
      }
      emit?.(row);
    }
    for (const pair of pairs.values()) ranked.push(pair);
  }
  return { ranked, combinations };
}

export function discoverItemCandidates(records: readonly ItemSearchRecord[], year: number,
  existing: readonly CandidatePair[], topN: number) {
  const result = rankItemCandidates(records, year, existing, topN);
  return { combinations: result.combinations, pairs: result.ranked.map(row => row.pair)
    .sort((a, b) => a.a.localeCompare(b.a, "en") || a.b.localeCompare(b.b, "en")) };
}

/** Review mode ranks all partners, including existing candidates, in the five-year window. */
export function rankQuestionItems(records: readonly ItemSearchRecord[], year: number, topN: number) {
  const rows: QuestionRanking[] = [];
  rankItemCandidates(records, year, [], topN, row => rows.push(row));
  return rows.sort((a, b) => a.questionId.localeCompare(b.questionId, "en"));
}
