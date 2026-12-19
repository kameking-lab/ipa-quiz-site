import { describe, expect, it } from "vitest";
import { calculateFrequency } from "../../scripts/frequency/v2/data";
import type { PilotQuestion } from "../../scripts/frequency/v2/corpus";
import { annualWeight, frequencyLevels, occurrenceWeight } from "../../scripts/frequency/v2/levels";
import { extractStatements, statementPairs } from "../../scripts/frequency/v2/statements";
import { topicDecisions, type Topic } from "../../scripts/frequency/v2/topics";

const sample = (id: string, year: number, overrides: Partial<PilotQuestion> = {}): PilotQuestion => ({
  id, sitting: { id: String(year), year, kind: "sitting", label: String(year) },
  date: "", subject: "general", domain: "general", number: 1, prompt: "適切なものはどれか。",
  original: "", conditions: [], choices: {},
  choiceLabels: {}, answers: ["1"], ambiguousAnswers: false, explanation: "", choiceExplanations: {}, truth: {},
  figures: [], figureRequired: false, href: "", source: "", tags: [], hash: id, ...overrides,
});

describe("頻出度v2の段階", () => {
  it("同点を分割せず、点差のある範囲で目安に近い最多段階を選ぶ", () => {
    const distribute = (sizes: number[], scores: number[]) => sizes.flatMap((size, i) => Array<number>(size).fill(scores[i]));
    expect(frequencyLevels(distribute([10, 20, 30, 25, 15], [130, 80, 44, 20, 0]))).toMatchObject({
      k: 5, cuts: [130, 80, 44, 20],
    });
    expect(frequencyLevels(distribute([10, 20, 30, 25, 15], [130, 129, 44, 20, 0])).k).toBe(5);
    expect(frequencyLevels(distribute([30, 30, 40], [40, 20, 0])).k).toBe(3);
    expect(frequencyLevels(distribute([30, 70], [20, 0])).k).toBe(0);
    expect(frequencyLevels(distribute([30, 70], [1, 0])).level(0)).toBeNull();
    expect(frequencyLevels(distribute([3, 97], [400, 0])).k).toBe(0);
    expect(frequencyLevels(Array(100).fill(200)).level(200)).toBeNull();
    expect(frequencyLevels(Array(100).fill(0)).k).toBe(0);
  });

  it("三素材に別々の実施回集合を使い、肢は最大だけを加点する", () => {
    const choices = {
      "1": "可動部の動きが止まってから安全ガードを開ける。",
      "2": "ガードを閉じても設備を自動で再始動させない。",
    };
    const q = [2024, 2025, 2026].map(year => sample("q" + year, year, { choices }));
    const statements = q.flatMap(row => extractStatements(row).statements);
    const all = q.map(row => row.id);
    const topic: Topic = { topicId: "guard", name: "ガード", rule: "停止後の開放", includes: ["安全ガード"],
      excludes: ["停止指示"], anchors: [q[0].id], revision: "1" };
    const a = statements.filter(row => row.key === "1").map(row => row.id);
    const b = statements.filter(row => row.key === "2").map(row => row.id);
    const computed = calculateFrequency(q, 2026, 3, [topic], new Map(all.map(id => [id, topic.topicId])),
      [all], statements, [a, b], [a, b]);
    expect(computed.rows.map(row => [row.A, row.AB, row.ABC])).toEqual([[100, 300, 700], [100, 300, 700], [100, 300, 700]]);
    expect(computed.data?.q.q2024.b).toHaveLength(2);
  });

  it("年度と実施回を別扱いし、3～5年度の実際の分母を使う", () => {
    expect([2021, 2022, 2023, 2024, 2025, 2026, 2027].map(year => annualWeight(2026, year)))
      .toEqual([0, 6, 7, 8, 9, 10, 0]);
    expect(occurrenceWeight([0, 0], [9, 10])).toBe(0);
    expect(occurrenceWeight([0, 1, 1], [9, 10])).toBe(19);
    const topic: Topic = { topicId: "rule", name: "規則", rule: "共通の規則",
      includes: ["同じ条件"], excludes: ["別条件"], anchors: ["q2024"], revision: "1" };
    for (const [years, expected] of [[[2024, 2025, 2026], 70], [[2023, 2024, 2025, 2026], 56],
      [[2022, 2023, 2024, 2025, 2026], 48]] as const) {
      const q = years.map(year => sample("q" + year, year));
      const assigned = new Map(q.map(row => [row.id, row.sitting.year >= 2025 ? "rule" : row.id]));
      const dictionary = [topic, ...q.filter(row => row.sitting.year < 2025).map(row => ({ ...topic, topicId: row.id }))];
      const result = calculateFrequency(q, 2026, years.length, dictionary, assigned, q.map(row => [row.id]), [], [], []);
      expect(result.data?.q.q2026.p).toBe(expected);
      expect(result.data?.d5).toBe(years.length);
    }
    const q = [sample("a", 2025), sample("b", 2026)];
    expect(calculateFrequency(q, 2026, 2, [], new Map(), [["a", "b"]], [], [], [])).toMatchObject({
      data: null, eligible: true, rows: [{ ABC: null, C: 400 }, { ABC: null, C: 400 }],
    });
  });
});

describe("原記述", () => {
  const right = "必要な物がすぐ取り出せるように、置く場所を決めて保管する。";
  const wrong = "必要な物がすぐ取り出せるように、置く場所を決めずに保管する。";

  it("原記述の正誤を正答キーと区別し、組合せの肢から記号だけの肢を除く", () => {
    const actual = extractStatements(sample("a", 2025, {
      prompt: "次のイ～ロの記述について、適切でないものの組合せはどれか。\nイ " + wrong + "\nロ " + right,
      choices: { "1": "イ", "2": "ロ" },
    }));
    expect(actual.combination).toBe(true);
    expect(actual.statements.map(row => [row.key, row.truth])).toEqual([["イ", 0], ["ロ", 1]]);
    const relative = extractStatements(sample("a", 2025, {
      prompt: "最も不適当なものはどれか。", choices: { "1": wrong, "2": right, "3": "340 kg" },
    }));
    expect(relative.statements.map(row => row.truth)).toEqual([null, null]);
    expect(relative.excluded).toHaveLength(1);
  });

  it("全文一致を使い、明示的な根拠がある場合に反転のみを同じ判断として扱う", () => {
    const a = extractStatements(sample("a", 2024, { choices: { "1": right } })).statements[0];
    const b = extractStatements(sample("b", 2025, { choices: { "1": right } })).statements[0];
    const c = extractStatements(sample("c", 2026, {
      prompt: "不適切なものはどれか。", choices: { "1": wrong },
    })).statements[0];
    const automatic = statementPairs([a, b, c], new Map(), []);
    expect(automatic.decisions).toMatchObject([{ label: "same_statement", status: "automatic" }]);
    const reviewed = statementPairs([a, b, c], new Map(), [a, b].map(statement => ({
      a: statement.id, b: c.id, label: "flip", reason: "置く場所を決めるかどうかが反転",
    })));
    expect(reviewed.identical.map(group => group.length)).toEqual([2, 1]);
    expect(reviewed.variants.map(group => group.length)).toEqual([3]);
    expect(() => statementPairs([a, b, { ...c, truth: null }], new Map(), [{
      a: a.id, b: c.id, label: "flip", reason: "誤り",
    }])).toThrow();
  });

  it("正誤の並びを選ぶ問題では、公式正答の正誤を各原記述に対応付ける", () => {
    const actual = extractStatements(sample("a", 2025, {
      prompt: "次の（イ）から（ロ）の正誤の組み合わせとして適切なものはどれか。（イ）" + right + "（ロ）" + wrong,
      choices: { "1": "（イ）正／（ロ）誤", "2": "誤・正" },
    }));
    expect(actual.combination).toBe(true);
    expect(actual.statements.map(row => [row.key, row.truth])).toEqual([["イ", 1], ["ロ", 0]]);
  });
});

it("主論点の判定で推定分野を訂正しても科目の境界を保つ", () => {
  const a = sample("a", 2025, { domain: "電気・制御" });
  const b = sample("b", 2026, { domain: "分野未確定" });
  const topic: Topic = { topicId: "current", name: "直列回路の電流",
    rule: "電圧を合成抵抗で割る", includes: ["直列回路"], excludes: ["並列回路"], anchors: [a.id], revision: "1" };
  const decisions = [
    { questionId: a.id, topicId: topic.topicId, reason: "直列回路", source: "設問" },
    { questionId: b.id, topicId: topic.topicId, reason: "直列回路", source: "設問", domain: a.domain },
  ];
  expect(topicDecisions([a, b], [topic], decisions).assigned.size).toBe(2);
  expect(() => topicDecisions([a, { ...b, subject: "other" }], [topic], decisions)).toThrow();
});

describe("改訂版の段階境界", () => {
  it("最低段階を50%以内に収め、分割できない同点は維持する", () => {
    const distribute = (sizes: number[]) => sizes.flatMap((size, i) => Array<number>(size).fill(sizes.length - i));
    const feasible = distribute([10, 20, 25, 5, 40]);
    const levels = frequencyLevels(feasible);
    expect(feasible.filter(score => levels.level(score) === 1)).toHaveLength(40);
    const impossible = distribute([10, 15, 10, 10, 55]).map(score => score - 1);
    const tied = frequencyLevels(impossible);
    expect(impossible.filter(score => tied.level(score) === null)).toHaveLength(55);
    expect(tied.k).toBe(4);
    expect(frequencyLevels(impossible.map(score => score + 1)).k).toBe(0);
  });

  it("各段階を3問以上かつ5%以上とし、小さい同点群は隣と合わせる", () => {
    const scores = [2, 18, 8, 32, 40].flatMap((size, i) => Array<number>(size).fill(5 - i));
    const levels = frequencyLevels(scores);
    expect(levels.k).toBe(4);
    expect(levels.cuts).toEqual([4, 3, 2]);
    const small = frequencyLevels([5, 5, 4, 4, 3, 3, 2, 2, 0, 0]);
    expect(small.k).toBe(2);
  });
});

it("0点50%以上を段階対象から外し、残りの同点と人数条件を保つ", () => {
  const positive = [5, 10, 15, 12, 8].flatMap((count, i) => Array<number>(count).fill(100 - 10 * i));
  const levels = frequencyLevels([...positive, ...Array<number>(50).fill(0)]);
  expect(levels.k).toBe(5);
  expect(levels.level(0)).toBeNull();
  expect(positive.map(levels.level).filter(level => level === 5)).toHaveLength(5);
  const belowThreshold = frequencyLevels([...positive, ...Array<number>(49).fill(0)]);
  expect(belowThreshold.level(0)).toBe(1);
  expect(frequencyLevels([100, 100, 90, 90, 0, 0, 0, 0]).k).toBe(0);
});
