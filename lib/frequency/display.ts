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
  line: string;
}

export interface FrequencyDisplay {
  level: number | null;
  levels: number;
  levelLabel: string;
  evidence?: string;
  choices: Record<string, FrequencyChoice>;
  combination: boolean;
}

export function frequencyWindow(years: number) {
  return years === 5 ? "直近5年度" : `収録${years}年度`;
}

export function choiceFrequency(display: FrequencyDisplay | undefined, key: string) {
  return display && !display.combination && Object.hasOwn(display.choices, key) ? display.choices[key] : undefined;
}

export function libraryChoiceFrequency(display: FrequencyDisplay | undefined, number: number) {
  return choiceFrequency(display, String(number)) ?? choiceFrequency(display, String.fromCodePoint(0x245f + number));
}
