import type { PilotQuestion } from "../v2/corpus";
import { extractStatements, type Statement, type Truth } from "../v2/statements";

const series = ["abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "アイウエオカキクケコ", "イロハニホヘトチ", "①②③④⑤⑥⑦⑧⑨⑩"];
const label = "a-zA-Zａ-ｚＡ-Ｚアイウエオカキクケコイロハニホヘトチ①-⑩";
const marker = new RegExp(`(?:^|\\n|(?<=[。．]))[ \\t　]*(?:[（(]([${label}])[）)]|([${label}])(?:[）).．、:：][ \\t　]*|[ \\t　]+)|([①-⑩]))[ \\t　]*`, "gu");
const fold = (text: string) => text.replace(/[！-～｡-ﾟ]+/gu, part => part.normalize("NFKC"));
const truthWords = /(?:正誤|正しい|誤り|誤って|適切|不適切|妥当|適当|正解|正しく)/u;
const negative = /(?:誤り|誤っている|正しくない|不適切|不適当|妥当でない|適切でない)/u;
const symbols: Record<string, Truth> = { 正: 1, 誤: 0, "○": 1, "〇": 1, "×": 0, "◯": 1 };

/** Extract printed, sequential statement labels from combination questions. */
export function extractCombinationStatements(q: PilotQuestion): Statement[] {
  const markers = [...q.original.matchAll(marker)];
  const keyOf = (m: RegExpMatchArray) => fold(m[1] ?? m[2] ?? m[3]);
  for (let start = 0; start < markers.length - 1; start++) {
    const first = keyOf(markers[start]);
    for (const alphabet of series.filter(s => s[0] === first)) {
      let end = start + 1;
      while (end < markers.length && keyOf(markers[end]) === alphabet[end - start]) end++;
      if (end - start < 2) continue;
      const keys = [...alphabet.slice(0, end - start)];
      const lead = q.original.slice(0, markers[start].index);
      const texts = markers.slice(start, end).map((m, i) => q.original.slice(m.index + m[0].length, markers[start + i + 1]?.index).trim());
      if (texts.some(text => !text)) continue;
      const values = Object.values(q.choices);
      // Preserve circled labels and their distinction from ordinary digits.
      const compact = (value: string) => {
        const printed = fold(value).trim();
        const stripped = /^[①-⑩]\s+/u.test(printed) && !keys.includes(printed[0]) ? printed.slice(1) : printed;
        return stripped.replace(/[\s,、・/／:：()（）【】［］\[\]]/gu, "");
      };
      const lookup = (value: string) => keys.find(key => key.toLowerCase() === value.toLowerCase());
      const parseVerdicts = (value: string): Truth[] | null => {
        const v = compact(value).replace(/正しい/gu, "正").replace(/誤り/gu, "誤");
        if (v.length === keys.length && [...v].every(c => Object.hasOwn(symbols, c))) return [...v].map(c => symbols[c]);
        if (v.length !== keys.length * 2) return null;
        const mapped = new Map<string, Truth>();
        for (let i = 0; i < v.length; i += 2) {
          const key = lookup(v[i]);
          if (!key || mapped.has(key) || !Object.hasOwn(symbols, v[i + 1])) return null;
          mapped.set(key, symbols[v[i + 1]]);
        }
        return keys.map(key => mapped.get(key) ?? null);
      };
      const parseSelected = (value: string): Truth[] | null => {
        let v = compact(value);
        const explicit = /(?:のみ|だけ|ともに?|いずれも|すべて|全て|が|は|も)?(正しい|正しくない|誤り|誤っている|適切|不適切)$/u.exec(v);
        const polarity = explicit ? (negative.test(explicit[1]) ? 0 : 1) : negative.test(lead) ? 0 : 1;
        if (explicit) v = v.slice(0, -explicit[0].length);
        if (!explicit && !truthWords.test(lead)) return null;
        if (/^(?:全て|すべて|両方|いずれも|どちらも)$/u.test(v)) return keys.map(() => polarity);
        if (/^(?:正しいものはない|なし|ない|該当なし|該当するものはない)$/u.test(v)) return keys.map(() => polarity === 1 ? 0 : 1);
        v = v.replace(/及び|および|と|も/gu, "");
        const selected = [...v].map(lookup);
        if (!selected.length || selected.some(key => !key) || new Set(selected).size !== selected.length) return null;
        if (!explicit && /(?:正誤|[○×]|最も|より適切)/u.test(lead)) return null;
        return keys.map(key => selected.includes(key) ? polarity : polarity === 1 ? 0 : 1);
      };
      const verdicts = values.map(parseVerdicts);
      const selected = values.map(parseSelected);
      const parsed = values.length && verdicts.every(v => v !== null) ? verdicts
        : values.length && selected.every(v => v !== null) ? selected : null;
      // If the official response is an integer count or a table that cannot
      // be decoded, retain printed statements without inferring their truth.
      if (!parsed && (!truthWords.test(lead) || !/(?:組み?合[わ]?せ|正誤|[○×]|個数|いくつ|ものの数)/u.test(lead))) continue;
      if (!parsed && /(?:空欄|語群|当てはまる|あてはまる|結びつけ)/u.test(lead)) continue;
      const correctIndex = Object.keys(q.choices).indexOf(q.answers[0]);
      const inferred = !q.ambiguousAnswers && q.answers.length === 1 && correctIndex >= 0 ? parsed?.[correctIndex] : null;
      return keys.map((printed, i) => {
        // Kana/number labels can also be the existing choice keys. Use an
        // explicit statement key in that case, leaving the choice key intact.
        const key = Object.hasOwn(q.choices, printed) ? `記述:${printed}` : printed;
        const truth = inferred?.[i] ?? null;
        return { id: JSON.stringify([q.id, key]), questionId: q.id, key, subject: q.subject, domain: q.domain,
          sitting: q.sitting.id, raw: texts[i], text: texts[i], truth,
          truthSource: truth === null ? "unknown" : "公式正答が示す原記述の組合せ", context: null };
      });
    }
  }
  return [];
}

/** Preserve all previously recognized combination keys when extending the extractor. */
export function generalCombinationStatements(q: PilotQuestion, legacy = extractStatements(q)): Statement[] {
  const extended = extractCombinationStatements(q);
  if (!legacy.combination) return extended;
  const merged = new Map(legacy.statements.map(s => [s.key, s]));
  for (const statement of extended) {
    const key = statement.key.replace(/^記述:/u, "");
    const old = merged.get(key);
    merged.set(key, old ? { ...old, truth: old.truth ?? statement.truth,
      truthSource: old.truth === null ? statement.truthSource : old.truthSource } :
      { ...statement, key, id: JSON.stringify([q.id, key]) });
  }
  return [...merged.values()];
}
