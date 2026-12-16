import { createReadStream } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { classifyCandidate, prepareCandidate, type Edge, type Label, type ScoredPair } from "./candidates";
import { recentWindow, type FrequencyQuestion } from "./corpus";

export const pairKey = (a: string, b: string) => JSON.stringify(a < b ? [a, b] : [b, a]);

export interface ReviewPair {
  edge: Edge;
  previous?: Label;
  review: "figure" | "topic" | "closure" | "outside" | "audit";
  automatic?: boolean;
}

export interface JudgedPair {
  edge: Edge;
  label: Label;
  figure: boolean;
}

export function existingReviewPairs(judged: readonly JudgedPair[]): ReviewPair[] {
  return judged.flatMap(({ edge, label, figure }) => {
    if (label === "same" || (!figure && label !== "topic")) return [];
    return [{ edge, previous: label, review: figure ? "figure" : "topic" }];
  });
}

export async function outsideReviewPairs(
  dir: string, rows: readonly FrequencyQuestion[], auto: readonly Edge[], judged: readonly JudgedPair[],
): Promise<ReviewPair[]> {
  const { from } = recentWindow(rows);
  const byId = new Map(rows.map(row => [row.question.id, row]));
  const prepared = new Map(rows.map(({ question }) => [question.id, prepareCandidate(question)]));
  const known = new Set([...auto, ...judged.map(({ edge }) => edge)].map(edge => pairKey(...edge)));
  const same = [...auto, ...judged.filter(pair => pair.label === "same").map(pair => pair.edge)];
  const components = new Map<string, Set<string>>();
  for (const [a, b] of same) {
    if (components.get(a) && components.get(a) === components.get(b)) continue;
    const component = new Set([...(components.get(a) ?? [a]), ...(components.get(b) ?? [b])]);
    for (const id of component) components.set(id, component);
  }
  const missing = new Map<string, Edge>();
  for (const component of new Set(components.values())) {
    const ids = [...component].sort();
    for (const [i, a] of ids.entries()) {
      for (const b of ids.slice(i + 1)) {
        const left = byId.get(a)!;
        const right = byId.get(b)!;
        if (left.sitting.id === right.sitting.id ||
            Math.max(left.sitting.year, right.sitting.year) >= from || known.has(pairKey(a, b))) continue;
        missing.set(pairKey(a, b), [a, b]);
      }
    }
  }

  const result: ReviewPair[] = [];
  const selected = new Set<string>();
  const input = createInterface({ input: createReadStream(join(dir, "pairs.jsonl")), crlfDelay: Infinity });
  for await (const line of input) {
    if (!line) continue;
    const pair = JSON.parse(line) as ScoredPair;
    const edge: Edge = [pair.a.id, pair.b.id];
    const [a, b] = edge.map(id => byId.get(id));
    if (!a || !b || a.sitting.id === b.sitting.id || a.question.session !== b.question.session) {
      throw new Error(`段階Aの比較対象が現行データと一致しません: ${pairKey(...edge)}`);
    }
    if (Math.max(a.sitting.year, b.sitting.year) >= from) continue;
    const key = pairKey(...edge);
    const closure = missing.delete(key);
    const label = classifyCandidate("ap", prepared.get(edge[0])!, prepared.get(edge[1])!, pair,
      pair.a.hasFigure || pair.b.hasFigure);
    if (label !== "drop" || closure) {
      if (selected.has(key)) throw new Error(`段階Aの窓外ペアが重複しています: ${key}`);
      selected.add(key);
      result.push({ edge, review: closure ? "closure" : "outside", automatic: label === "same" });
    }
  }
  // Closure also requires the pairs omitted by the score floor in stage A.
  for (const edge of missing.values()) result.push({ edge, review: "closure" });
  return result;
}

export async function loadReviewLabels(file: string, pairs: readonly ReviewPair[], previousSame: readonly Edge[]) {
  const expected = new Set(pairs.filter(pair => !pair.automatic).map(({ edge }) => pairKey(...edge)));
  const priorMatches = new Map(previousSame.map(edge => [pairKey(...edge), edge]));
  const labels = new Map<string, Label>();
  const corrections: ReviewPair[] = [];
  const contents = await readFile(file, "utf8");
  for (const line of contents.split(/\r?\n/u)) {
    if (!line.trim()) continue;
    const row: unknown = JSON.parse(line);
    if (!Array.isArray(row) || row.length !== 3) throw new Error(`段階Eの形式が不正です: ${file}`);
    const [a, b, label] = row;
    if (typeof a !== "string" || typeof b !== "string" ||
        (label !== "same" && label !== "topic" && label !== "different")) {
      throw new Error(`段階EのIDまたはラベルが不正です: ${line}`);
    }
    const key = pairKey(a, b);
    if (labels.has(key)) throw new Error(`段階Eの重複ペア: ${key}`);
    if (!expected.delete(key)) {
      // Independent inspection can also correct a previously adjudicated match.
      const edge = priorMatches.get(key);
      if (!edge || label === "same") throw new Error(`段階Eの対象外ペア: ${key}`);
      corrections.push({ edge, previous: "same", review: "audit" });
    }
    labels.set(key, label);
  }
  if (expected.size) throw new Error(`段階Eの判定が欠落: ${file}（${expected.size}組）`);
  return { labels, corrections };
}
