import { normalizeExact } from "../candidates";
import { textGrams } from "../scoring";
import type { PilotQuestion } from "./corpus";
import type { strictRepeats } from "./repeats";
import type { statementPairs } from "./statements";

export interface AutomotiveReview {
  statements: Record<string, Record<string, { context: string | null; reason: string }>>;
  zeroBefore: string[];
  unresolved: string[];
}

function membership(groups: string[][]) {
  return new Map(groups.flatMap((group, i) => group.map(id => [id, i] as const)));
}

export function automotiveConflicts(b: ReturnType<typeof statementPairs>, c: Awaited<ReturnType<typeof strictRepeats>>) {
  const identical = membership(b.identical);
  const variants = membership(b.variants);
  const repeats = membership(c.groups);
  return {
    B: b.decisions.filter(({ a, b, label }) =>
      label !== "different" && (variants.get(a) !== variants.get(b) ||
        (label === "same_statement" && identical.get(a) !== identical.get(b)))),
    C: c.decisions.filter(({ a, b, label }) => label === "same" && repeats.get(a) !== repeats.get(b)),
  };
}

const formula = [
  /(?:電流|電圧|合成抵抗|抵抗値|オームの法則)/gu,
  /(?:理論|図示|正味)熱効率|図示仕事|供給熱量/gu,
  /(?:長径|短径|カム・?リフト|圧縮比|行程容積|燃焼室容積)/gu,
  /(?:トルク比|速度比|伝達効率|変速比|歯数)/gu,
  /(?:周波数|波長|周期|回転速度|比重|温度補正)/gu,
];

function features(q: PilotQuestion) {
  const prompt = q.prompt.replace(/(?:に関する)?(?:次のうち|次の記述のうち)|(?:適切|不適切|正しい|誤っている)ものは[^。]*どれか。?/gu, "");
  const answer = q.answers.map(key => q.choices[key] ?? "").join(" ");
  const explanation = q.answers.map(key => q.choiceExplanations[key] ?? "").join(" ") + " " + q.explanation;
  const combined = normalizeExact([prompt, answer, explanation].join(" "));
  const parts = (prompt + " " + answer + " " + q.tags.join(" ")).match(/[ァ-ヴー・]{3,}|[A-Z]{2,}[0-9]*/gu) ?? [];
  const clauses = /法令|保安基準|告示|施行(?:令|規則)|第[\d一二三四五六七八九十]+条/u.test(combined)
    ? textGrams(combined.replace(/道路運送車両の保安基準(?:の細目を定める告示)?|適切なもの|次のうち|どれか/gu, "")) : new Set<string>();
  return {
    prompt: textGrams(prompt),
    answer: textGrams(answer.replace(/^\s*\([\d]+\)\s*/u, "")),
    explanation: textGrams(explanation.replace(/(?:公式)?正答は\s*[(（]?[1-9①-⑨][)）]?。?/gu, "")),
    parts: new Set(parts.map(part => normalizeExact(part).replace(/・/gu, ""))),
    formula: new Set(formula.flatMap(pattern => combined.match(pattern) ?? [])),
    clauses,
  };
}

export function automotiveCandidates(questions: PilotQuestion[], zero: ReadonlySet<string>) {
  const index = questions.map(features);
  const sources = Object.keys(index[0] ?? {}) as (keyof ReturnType<typeof features>)[];
  return questions.map((question, i) => {
    const isZero = zero.has(question.id);
    const search = sources.map(source => {
      const a = index[i][source];
      const limit = source === "prompt" ? 8 : 3;
      const matches = questions.flatMap((other, j) => {
        if (i === j || question.subject !== other.subject || question.sitting.id === other.sitting.id ||
            (isZero && question.sitting.year === other.sitting.year)) return [];
        const b = index[j][source];
        let shared = 0;
        for (const value of a) if (b.has(value)) shared++;
        return shared ? [{ id: other.id, score: shared / (a.size + b.size - shared) }] : [];
      });
      matches.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
      return [source, matches.slice(0, limit)] as const;
    });
    return { questionId: question.id, zero: isZero, sources: Object.fromEntries(search) };
  });
}
