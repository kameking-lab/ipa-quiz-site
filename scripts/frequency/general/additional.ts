import { textGrams, normalizeText } from "../scoring";
import { pairKey } from "../stage-e";
import type { PilotQuestion } from "../v2/corpus";
import { extractStatements } from "../v2/statements";
import type { CandidatePair } from "./candidates";

type Part = { text: string; grams: Set<string>; norm: number };
type Ranked = { other: string; score: number; source: string };
type Features = {
  q: PilotQuestion;
  stem: Part;
  answers: Part[];
  choices: Part[];
  choiceDetails: Part[];
  answerDetails: Part[];
  statements: Part[];
  explanation: Part;
  all: Part;
};

// Labels in combination choices are references to statements, not the
// statements themselves. Include Latin and kana labels printed in the stem.
export function combinationStatements(q: PilotQuestion): string[] {
  const extracted = extractStatements(q, text => informative(text));
  if (extracted.combination) return extracted.statements.map(s => s.text);
  const choices = Object.values(q.choices).map(x => x.normalize("NFKC").trim());
  const reference = /^[a-zA-Zア-オ](?:\s*[,、・ ]\s*[a-zA-Zア-オ])*$/u;
  const mapping = /^[a-zA-Zア-オ]\s*[:：]/u;
  if (!choices.length || !choices.every(x => reference.test(x) || mapping.test(x))) return [];
  const markers = [...q.original.normalize("NFKC").matchAll(/(?:^|\n|(?<=。))[ \t]*[（(]?([a-zA-Zア-オイロハニホ])[）)]?(?:[ \t]*[:：.．、][ \t]*|[ \t]+)/gu)];
  if (markers.length < 2) return [];
  const body = q.original.normalize("NFKC");
  return markers.map((m, i) => body.slice(m.index + m[0].length, markers[i + 1]?.index).trim()).filter(Boolean);
}

function offer(list: Ranked[], entry: Ranked, limit: number) {
  const position = list.findIndex(item => item.score < entry.score ||
    item.score === entry.score && item.other.localeCompare(entry.other, "en") > 0);
  if (position === -1 && list.length >= limit) return;
  list.splice(position === -1 ? list.length : position, 0, entry);
  if (list.length > limit) list.pop();
}

function informative(text: string) {
  const normalized = normalizeText(text);
  return normalized.length >= 2 && /\p{L}/u.test(normalized) &&
    !/^(?:正しい|誤り|適切|不適切|[a-z]{1,2}|[ア-オイロハニホ]{1,2})$/u.test(normalized);
}

/**
 * Search only remaining pairs using the original source snapshot. A small
 * per-endpoint shortlist is retrieved by subject-local IDF cosine and
 * reranked using individual answers, choices and combination statements.
 * The union of the top k nominations is emitted once per unordered pair.
 */
export function discoverAdditionalCandidates(
  questions: readonly PilotQuestion[], year: number, existing: readonly CandidatePair[], topK: number,
): CandidatePair[] {
  if (!Number.isSafeInteger(topK) || topK < 1) throw new Error("additional-top-k: 正の整数を指定してください");
  const known = new Set(existing.map(p => pairKey(p.a, p.b)));
  const byId = new Map(questions.map(q => [q.id, q]));
  const groups = new Map<string, PilotQuestion[]>();
  const result = new Map<string, CandidatePair>();
  for (const q of questions) {
    const group = groups.get(q.subject) ?? [];
    group.push(q);
    groups.set(q.subject, group);
  }
  for (const group of groups.values()) {
    if (!group.some(q => q.sitting.year >= year - 4) || new Set(group.map(q => q.sitting.id)).size < 2) continue;
    const features: Features[] = group.map(q => {
      const part = (text: string): Part => ({ text: normalizeText(text), grams: textGrams(text), norm: 0 });
      const choices = Object.values(q.choices).filter(informative).map(part);
      const detail = (key: string) => [q.choices[key], q.choiceExplanations?.[key]].filter(Boolean).join(" ");
      const choiceDetails = Object.keys(q.choices).map(detail).filter(informative).map(part);
      const answerDetails = q.answers.map(detail).filter(informative).map(part);
      const statements = combinationStatements(q).filter(informative).map(part);
      const answers = q.answers.map(key => q.choices[key] ?? "").filter(informative).map(part);
      const stem = part([q.original, ...q.conditions].join("\n"));
      const explanation = part(q.explanation ?? "");
      const all = part("");
      for (const p of [stem, explanation, ...choices, ...statements, ...choiceDetails, ...answers]) {
        for (const gram of p.grams) all.grams.add(gram);
      }
      return { q, stem, explanation, choices, statements, answers, choiceDetails, answerDetails, all };
    });
    const postings = new Map<string, number[]>();
    features.forEach(({ all }, i) => {
      for (const gram of all.grams) {
        const indexes = postings.get(gram) ?? [];
        indexes.push(i);
        postings.set(gram, indexes);
      }
    });
    const weights = new Map<string, number>();
    for (const [gram, indexes] of postings) {
      if (indexes.length > Math.max(6, group.length * 0.35)) continue;
      weights.set(gram, Math.log(1 + group.length / indexes.length) ** 2);
    }
    for (const f of features) {
      for (const p of [f.stem, f.explanation, f.all, ...f.choices, ...f.statements, ...f.answers,
        ...f.choiceDetails, ...f.answerDetails]) {
        for (const gram of p.grams) p.norm += weights.get(gram) ?? 0;
      }
    }
    const similarity = (a: Part, b: Part) => {
      if (!a.norm || !b.norm) return 0;
      let dot = 0;
      const [small, large] = a.grams.size < b.grams.size ? [a, b] : [b, a];
      for (const gram of small.grams) if (large.grams.has(gram)) dot += weights.get(gram) ?? 0;
      return dot / Math.sqrt(a.norm * b.norm);
    };
    const compare = (a: Features, b: Features, initial: number) => {
      let score = initial;
      let source = "追加:本文・全肢・解説";
      const improve = (value: number, reason: string) => {
        if (value > score) { score = value; source = reason; }
      };
      const context = similarity(a.stem, b.stem);
      improve(0.75 * context + 0.25 * initial, "追加:本文類似");
      // A correct term appearing in the other's stem can indicate a
      // reversed definition. Check long descriptions by weighted similarity.
      for (const [x, y] of [[a, b], [b, a]]) {
        for (const answer of x.answers) {
          for (const part of [y.stem, ...y.choices, ...y.statements]) {
            const exact = answer.text.length >= 3 && part.text.includes(answer.text);
            improve(0.73 * (exact ? 1 : similarity(answer, part)) + 0.27 * initial,
              "追加:正答と本文・選択肢の交差");
          }
          // Explanation often spells out the term used in the other question.
          improve(0.65 * similarity(answer, y.explanation) + 0.35 * initial, "追加:正答と解説の交差");
        }
        for (const answer of x.answerDetails) {
          for (const detail of y.choiceDetails) {
            improve(0.79 * similarity(answer, detail) + 0.21 * initial, "追加:肢別解説の交差");
          }
          improve(0.72 * similarity(answer, y.stem) + 0.28 * initial, "追加:正答解説と本文の交差");
        }
      }
      const left = [...a.choices, ...a.statements];
      const right = [...b.choices, ...b.statements];
      let best = 0;
      let sum = 0;
      for (const p of left) {
        let local = 0;
        for (const r of right) local = Math.max(local, similarity(p, r));
        best = Math.max(best, local);
        sum += local;
      }
      const reason = a.statements.length || b.statements.length ? "追加:組合せ原記述" : "追加:選択肢の重なり";
      improve(0.68 * best + 0.18 * initial + 0.14 * context, reason);
      improve(0.78 * sum / Math.max(1, left.length, right.length) + 0.22 * initial, reason);
      for (const [x, y] of [[a, b], [b, a]]) {
        for (const p of [...x.choices, ...x.statements]) {
          improve(0.66 * similarity(p, y.stem) + 0.34 * initial, "追加:原記述と本文の交差");
        }
      }
      return { score, source };
    };
    const shortlists = features.map(() => [] as Ranked[]);
    const shortlistSize = Math.max(24, topK * 8);
    const overlaps = new Float64Array(features.length);
    for (const [i, f] of features.entries()) {
      const touched: number[] = [];
      for (const gram of f.all.grams) {
        const weight = weights.get(gram);
        if (!weight) continue;
        for (const j of postings.get(gram)!) {
          if (j >= i) break;
          if (!overlaps[j]) touched.push(j);
          overlaps[j] += weight;
        }
      }
      for (const j of touched) {
        const g = features[j];
        const initial = overlaps[j] / Math.sqrt(f.all.norm * g.all.norm);
        overlaps[j] = 0;
        if (initial < 0.035 || f.q.sitting.id === g.q.sitting.id ||
            Math.max(f.q.sitting.year, g.q.sitting.year) < year - 4 ||
            known.has(pairKey(f.q.id, g.q.id))) continue;
        offer(shortlists[i], { other: g.q.id, score: initial, source: "" }, shortlistSize);
        offer(shortlists[j], { other: f.q.id, score: initial, source: "" }, shortlistSize);
      }
    }
    const lookup = new Map(features.map(f => [f.q.id, f]));
    const ranked = new Map(features.map(f => [f.q.id, [] as Ranked[]]));
    const compared = new Set<string>();
    for (const [i, list] of shortlists.entries()) {
      const f = features[i];
      for (const item of list) {
        const key = pairKey(f.q.id, item.other);
        if (compared.has(key)) continue;
        compared.add(key);
        const g = lookup.get(item.other)!;
        const { score, source } = compare(f, g, item.score);
        if (score < 0.15) continue;
        offer(ranked.get(f.q.id)!, { other: g.q.id, score, source }, topK);
        offer(ranked.get(g.q.id)!, { other: f.q.id, score, source }, topK);
      }
    }
    for (const [id, list] of ranked) {
      for (const { other, source } of list) {
        const key = pairKey(id, other);
        const [a, b] = JSON.parse(key) as [string, string];
        result.set(key, { a, b, inputHashes: [byId.get(a)!.hash, byId.get(b)!.hash], sources: [source], statements: [] });
      }
    }
  }
  return [...result.values()].sort((a, b) => a.a.localeCompare(b.a, "en") || a.b.localeCompare(b.b, "en"));
}
