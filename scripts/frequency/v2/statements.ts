import { normalizeExact, type Edge } from "../candidates";
import { partitionGroups } from "../build-groups";
import { jaccardFromCounts, textGrams } from "../scoring";
import { pairKey } from "../stage-e";
import type { PilotQuestion } from "./corpus";

export type Truth = 0 | 1 | null;
export type StatementLabel = "same_statement" | "same_judgment" | "flip" | "different";
export interface Statement {
  id: string;
  questionId: string;
  key: string;
  subject: string;
  domain: string;
  sitting: string;
  raw: string;
  text: string;
  truth: Truth;
  truthSource: string;
  context: string | null;
}
export interface StatementDecision {
  a: string;
  b: string;
  label: StatementLabel;
  reason: string;
}

const negative = /(?:不適切|適切(?:で|とはいえ|とは言え)ない|適当でない|不適当|妥当でない|正しくない|誤り(?:のある|がある|である)?|誤[っつ]ている|間違[っつ]ている)/u;
const positive = /(?:適切|適当|妥当|正しい|定められている)/u;
const contextual = /(?:次の|上記|前記|本問|当該事例|この(?:場合|建築物|図|表|回路|条件|とき)|その(?:図|表|回路)|[図表][‐－ー-]?[0-9A-Z]|図に示|図中|下図|次図|下表|次表|(?:部|点|線|間|の)\s*[A-Z](?:[、。の点]|$))/u;
const legal = /(?:法令|法律|規則|条例|基準法|労働安全衛生法|施行令|施行規則|大臣|届出|行政庁|建築主事|都道府県知事|適合義務)/u;
const sourceLabel = /^\s*(?:\([0-9]+\)|[①-⑳]|[（(][０-９]+[）)])\s*/u;
const numberOnly = /^[\d.,+−\-×÷／/%℃°\s]+(?:[A-Za-zΩμµ²³°\s]+|年|秒|人|回|個|倍|台|日|箇所)?$/u;
const keys = "イロハニホヘトチ";
const subheading = new RegExp(`(?:^|\\n|(?<=[。．]))\\s*((?:[（(][${keys}][）)]|[${keys}](?=[.．、:：\\s])))\\s*`, "gu");

function printedText(raw: string) {
  return raw.trim().replace(sourceLabel, "");
}

function direction(prompt: string): 0 | 1 | null {
  const instruction = prompt.split(/\n|(?<=。)/u).find(line =>
    /(?:どれか|いくつか|選べ|選び|選びなさい|選び出|選択せよ|選択肢を選)/u.test(line)) ?? prompt;
  if (negative.test(instruction)) return 0;
  return positive.test(instruction) ? 1 : null;
}

function parseCombination(prompt: string, choices: Record<string, string>, answers: string[]) {
  const markers = [...prompt.matchAll(subheading)];
  if (markers.length < 2) return null;
  const groups = markers.map((match, index) => {
    const key = [...match[1]].find(char => keys.includes(char))!;
    const start = match.index + match[0].length;
    const end = markers[index + 1]?.index ?? prompt.length;
    return [key, prompt.slice(start, end).trim().replace(/^[.．、:：]\s*/u, "")] as const;
  });
  if (!groups.every(([key, value], i) => key === keys[i] && value)) return null;
  const allowed = new Set(groups.map(([key]) => key));
  const combination = (value: string) => [...normalizeExact(printedText(value)).replace(/[・,と及び、()‐－-]/gu, "")];
  const isCombination = (letters: string[]) => letters.length > 0 && letters.every(letter => allowed.has(letter));
  const isListed = Object.values(choices).length > 0 && Object.values(choices).every(value => isCombination(combination(value)));
  const lead = prompt.slice(0, markers[0].index + (markers[0][0].startsWith("。") ? 1 : 0));
  const verdicts = (value: string) => {
    const parts = normalizeExact(printedText(value)).split(/[\/・,]/u);
    if (parts.length !== groups.length) return null;
    const matches = parts.map(part => /^(?:\(([イロハニホヘトチ])\))?([正誤])$/u.exec(part));
    if (!matches.every((match, i) => match && (!match[1] || match[1] === groups[i][0]))) return null;
    return new Map(matches.map((match, i) => [groups[i][0], match![2] === "正"]));
  };
  const isVerdictList = /正誤/u.test(lead) && Object.values(choices).length > 0 &&
    Object.values(choices).every(value => verdicts(value) !== null);
  if (!isListed && !isVerdictList && !/(?:記述|事項|もの).{0,15}(?:個数|ものの数|いくつ)/u.test(lead)) return null;
  const correct = [...new Set(answers.flatMap(answer => combination(choices[answer] ?? "")))];
  return { groups, lead, selected: isListed && answers.length === 1 && isCombination(correct) ? new Set(correct) : null,
    truth: isVerdictList && answers.length === 1 ? verdicts(choices[answers[0]] ?? "") : null };
}

export function extractStatements(q: PilotQuestion, isIndependent?: (text: string, exact: string) => boolean) {
  const combo = parseCombination(q.prompt, q.choices, q.answers);
  const prompt = combo?.lead ?? q.prompt;
  const polarity = direction(prompt);
  const relative = /(?:最も|最適|最不適|最適切|より適切|最も近い)/u.test(prompt);
  const entries = combo?.groups ?? Object.entries(q.choices);
  const statements: Statement[] = [];
  const excluded: { key: string; reason: string }[] = [];
  for (const [key, raw] of entries) {
    const text = printedText(raw);
    const exact = normalizeExact(text);
    const count = [...exact].length;
    const independent = isIndependent?.(text, exact) ?? (count >= 10 && /(?:[。．.]|(?:である|する|なる|できる|ない|こと|とき|場合))$/u.test(text) && /\p{Script=Han}|\p{Script=Hiragana}/u.test(exact) &&
        !/[（(][イロハニホアルABCD][）)]/u.test(text));
    if (!independent || (isIndependent && !combo && /(?:空欄|当てはまる|あてはまる|組み合わせ|組合せ)/u.test(prompt) &&
        /[（(][イロハニホ][）)]|[／/]/u.test(text) && /[（(][イロハニホ][）)]/u.test(prompt)) ||
        numberOnly.test(exact) || /!?\[[^\]]*\]\(|<img\b/u.test(text) ||
        (!combo && /(?:当てはまる|並[べび]替え|空欄|組[み合]わせ|組合せ)/u.test(prompt) && polarity !== null)) {
      excluded.push({ key, reason: "原記述として独立しない形式" });
      continue;
    }
    const source = q.choiceExplanations[key] ?? "";
    const verdict = /^(?:選択肢\s*[^、:：]{1,6}[は：:]\s*)?(正しい|正解|適切|適当|誤り|不適切|不適当)[。．、：:\s]/u.exec(source)?.[1];
    const selected = combo ? combo.selected?.has(key) : q.answers.includes(key);
    const statementInLaw = legal.test(prompt + text) || ["houki", "gakka-II", "産業安全関係法令"].includes(q.subject);
    const explicit = !combo ? q.truth[key] : undefined;
    let truth: Truth = null;
    let truthSource = "unknown";
    if (!q.ambiguousAnswers && explicit !== undefined) {
      truth = explicit === null ? null : explicit ? 1 : 0;
      truthSource = "choiceFactTruth";
    } else if (!q.ambiguousAnswers && combo?.truth?.has(key) && !statementInLaw) {
      truth = combo.truth.get(key) ? 1 : 0;
      truthSource = "公式正答が示す原記述の正誤";
    } else if (!q.ambiguousAnswers && selected !== undefined && polarity !== null) {
      const inferred = selected ? polarity : polarity === 0 ? 1 : 0;
      if (!relative && !statementInLaw) {
        truth = inferred;
        truthSource = combo ? "公式正答が示す原記述の組合せ" : "公式正答と設問の向き";
      } else if (!combo && verdict && verdict !== "正解" && (negative.test(verdict) ? 0 : 1) === inferred) {
        truth = inferred;
        truthSource = "公式正答と原記述の個別解説";
      }
    }
    const context = statementInLaw || q.conditions.length || contextual.test(text) ||
      /ただし|この場合|次の条件|次の事例|記載の条件|次の建築物/u.test(prompt) ? null : "";
    statements.push({ id: JSON.stringify([q.id, key]), questionId: q.id, key, subject: q.subject,
      domain: q.domain, sitting: q.sitting.id, raw, text, truth, truthSource, context });
  }
  return { statements, excluded, combination: Boolean(combo) };
}

export function statementPairs(statements: Statement[], topicByQuestion: ReadonlyMap<string, string>,
  reviewed: readonly StatementDecision[], allowWithinQuestion = false) {
  const indexed = new Map<string, number[]>();
  const features = statements.map(s => ({ s, grams: textGrams(s.text), exact: normalizeExact(s.text) }));
  const featureKey = (s: Statement, gram: string) => JSON.stringify([s.subject, gram]);
  const frequency = new Map<string, number>();
  for (const { s, grams } of features) {
    for (const gram of grams) {
      const key = featureKey(s, gram);
      frequency.set(key, (frequency.get(key) ?? 0) + 1);
    }
  }
  const manual = new Map<string, StatementDecision>();
  const byId = new Map(statements.map(s => [s.id, s]));
  for (const entry of reviewed) {
    const a = byId.get(entry.a);
    const b = byId.get(entry.b);
    const key = pairKey(entry.a, entry.b);
    if (!a || !b || a.id === b.id || a.subject !== b.subject ||
        (a.questionId === b.questionId && !allowWithinQuestion) ||
        !entry.reason.trim() || manual.has(key) || !["same_statement", "same_judgment", "flip", "different"].includes(entry.label) ||
        (entry.label === "same_judgment" && (a.truth === null || a.truth !== b.truth)) ||
        (entry.label === "flip" && (a.truth === null || b.truth === null || a.truth === b.truth ||
          normalizeExact(a.text) === normalizeExact(b.text))) ||
        (entry.label === "same_statement" && a.truth !== null && b.truth !== null && a.truth !== b.truth)) {
      throw new Error(`肢判定の根拠または参照が不正 ${key}`);
    }
    manual.set(key, entry);
  }
  const decisions: (StatementDecision & { similarity: number; status: "automatic" | "reviewed" })[] = [];
  const candidates: { a: string; b: string; similarity: number; reason: string }[] = [];
  const excluded: { a: string; b: string; similarity: number; reason: string }[] = [];
  for (const [i, a] of features.entries()) {
    const shared = new Map<number, number>();
    for (const gram of a.grams) {
      const key = featureKey(a.s, gram);
      const previous = indexed.get(key) ?? [];
      for (const j of previous) shared.set(j, (shared.get(j) ?? 0) + 1);
      previous.push(i);
      indexed.set(key, previous);
    }
    for (const [j, count] of shared) {
      const b = features[j];
      if (a.s.questionId === b.s.questionId) continue;
      const similarity = jaccardFromCounts(count, a.grams.size, b.grams.size);
      const edge = { a: b.s.id, b: a.s.id, similarity };
      const key = pairKey(a.s.id, b.s.id);
      const decision = manual.get(key);
      if (decision) {
        decisions.push({ ...edge, ...decision, status: "reviewed" });
        manual.delete(key);
      } else if (a.exact === b.exact && [...a.exact].length >= 16 && a.s.truth !== null &&
          a.s.truth === b.s.truth && a.s.context !== null && a.s.context === b.s.context) {
        decisions.push({ ...edge, reason: "全文・適用条件・正誤一致", label: "same_statement", status: "automatic" });
      } else if (a.s.sitting !== b.s.sitting) {
        const topic = topicByQuestion.get(a.s.questionId);
        const sameTopic = topic !== undefined && topic === topicByQuestion.get(b.s.questionId);
        const reversal = a.s.truth !== null && b.s.truth !== null && a.s.truth !== b.s.truth &&
          /[\d]|ない|以上|未満|以下|超え|必要|不要|義務/u.test(a.exact + b.exact);
        const distinctive = count >= 16 && [...a.grams].filter(gram => b.grams.has(gram) &&
          (frequency.get(featureKey(a.s, gram)) ?? 0) <= 8).length >= 7;
        if (a.exact === b.exact || similarity >= 0.40 || (similarity >= 0.22 && (sameTopic || reversal || distinctive))) {
          candidates.push({ ...edge, reason: a.exact === b.exact ? "全文一致、条件または正誤確認" : similarity >= 0.40 ? "3-gram ≥ 0.40" : "論点・特徴語・反転兆候" });
        } else if (similarity >= 0.18) {
          excluded.push({ ...edge, reason: "類似度・救済条件の境界外" });
        }
      }
    }
  }
  for (const result of manual.values()) decisions.push({ ...result, similarity: 0, status: "reviewed" });
  const matches: Edge[] = decisions.filter(d => d.label === "same_statement").map(d => [d.a, d.b]);
  const sharedJudgments: Edge[] = decisions.filter(d => d.label === "flip" || d.label === "same_judgment").map(d => [d.a, d.b]);
  const ids = statements.map(s => s.id);
  const identical = partitionGroups(ids, matches, true);
  const variants = partitionGroups(ids, [...matches, ...sharedJudgments], true);
  return { decisions, candidates, excluded, identical, variants };
}
