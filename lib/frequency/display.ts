const LEVEL_NAMES: Readonly<Record<number, readonly string[]>> = {
  5: ["少ない", "やや少ない", "標準", "よく出る", "特によく出る"],
  4: ["少ない", "やや少ない", "よく出る", "特によく出る"],
  3: ["少ない", "標準", "よく出る"],
  2: ["比較的少ない", "よく出る"],
};

export function frequencyLevelName(level: number, levels: number) {
  return LEVEL_NAMES[levels]?.[level - 1];
}

export interface FrequencyChoice {
  same: number;
  judgments: number;
  flip: boolean;
  truth?: { yes: number; no: number };
}

export interface FrequencyDisplay {
  level: number | null;
  levels: number;
  years: number;
  period: string;
  topic: string;
  topicSittings: string[];
  sameSittings: string[];
  bestChoice?: FrequencyChoice;
  choiceSittings: string[];
  choices: Record<string, FrequencyChoice>;
  combination: boolean;
}

export function frequencyWindow(years: number) {
  return years === 5 ? "直近5年度" : `収録${years}年度`;
}

export function frequencyEvidence(display: FrequencyDisplay) {
  const { years, sameSittings, topicSittings, bestChoice } = display;
  const period = frequencyWindow(years);
  const same = sameSittings.length > 1;
  const choice = bestChoice && (bestChoice.flip ? bestChoice.judgments : bestChoice.same) > 1;
  const choiceText = bestChoice?.flip
    ? `同じ判断を問う選択肢は正誤の入れ替えを含め${bestChoice.judgments}回出ています。`
    : `同じ選択肢の記述は${bestChoice?.same}回出ています。`;
  const topic = `この論点は${period}で${topicSittings.length}回出ています。`;
  if (same) {
    return `この問題は${period}で${sameSittings.length}回出題されています（再出題）。${choice ? choiceText : `同じ論点は${topicSittings.length}回です。`}`;
  }
  if (choice && topicSittings.length > 1) return `この論点は${period}で${topicSittings.length}回、${choiceText}`;
  if (choice) return `${period}で、${choiceText}`;
  return topic;
}

export function choiceFrequency(display: FrequencyDisplay | undefined, key: string) {
  return display && !display.combination && Object.hasOwn(display.choices, key) ? display.choices[key] : undefined;
}

export function libraryChoiceFrequency(display: FrequencyDisplay | undefined, number: number) {
  return choiceFrequency(display, String(number)) ?? choiceFrequency(display, String.fromCodePoint(0x245f + number));
}

const STATEMENT_KEYS = "イロハニホヘトチ";
const STATEMENT_MARKER = /(?:^|\n|(?<=[。．]))[ \t　]*([（(][イロハニホヘトチ][）)]|[イロハニホヘトチ](?=[.．、:： \t　]))[.．、:： \t　]*/gu;

export function combinationStatements(prompt: string) {
  const markers = [...prompt.matchAll(STATEMENT_MARKER)];
  const statements = new Map<string, string>();
  for (const [i, marker] of markers.entries()) {
    const key = STATEMENT_KEYS[i];
    if (!key || !marker[1].includes(key)) return new Map<string, string>();
    const text = prompt.slice(marker.index + marker[0].length, markers[i + 1]?.index).trim();
    if (!text) return new Map<string, string>();
    statements.set(key, text);
  }
  return statements;
}
