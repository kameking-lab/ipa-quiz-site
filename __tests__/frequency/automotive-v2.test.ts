import { expect, it } from "vitest";
import { automotiveConflicts } from "../../scripts/frequency/v2/automotive";
import { automotiveStatementMatching, normalizeAutomotiveStatement } from "../../scripts/frequency/v2/automotive-matching";
import type { PilotQuestion } from "../../scripts/frequency/v2/corpus";
import { calculateFrequency } from "../../scripts/frequency/v2/data";
import { extractStatements, statementPairs, type Statement, type StatementDecision } from "../../scripts/frequency/v2/statements";

it("検証した判断が全肢で一致しても異なる誤答の文は同一記述に含めない", () => {
  const texts = [
    "ロータ1回転につき4回の吸入と吐出が行われる。",
    "ロータ1回転につき2回の吸入と吐出が行われる。",
    "ロータ1回転につき1回の吸入と吐出が行われる。",
  ];
  const statements: Statement[] = texts.map((value, i) => ({
    id: String(i), questionId: String(i), key: "ア", subject: "gakka",
    domain: "原動機", sitting: String(i), raw: value, text: value,
    truth: i === 0 ? 1 : 0, truthSource: "原問題", context: "二葉ルーツ式",
  }));
  const decisions: StatementDecision[] = [
    { a: "0", b: "1", label: "flip", reason: "正しい4回を2回に変更" },
    { a: "0", b: "2", label: "flip", reason: "正しい4回を1回に変更" },
  ];
  const c = { decisions: [], accepted: [], pending: [], groups: [],
    changes: [], priorAvailable: false, priorRepeated: 0 };
  const incomplete = statementPairs(statements, new Map(), decisions);
  expect(automotiveConflicts(incomplete, c).B).toHaveLength(1);
  const reviewed = statementPairs(statements, new Map(), [...decisions,
    { a: "1", b: "2", label: "same_judgment", reason: "異なる回数を述べるが二葉ルーツ式の吸入・吐出回数の規則を共有" }]);
  expect(automotiveConflicts(reviewed, c).B).toHaveLength(0);
  expect(reviewed.variants).toEqual([["0", "1", "2"]]);
  expect(reviewed.identical).toEqual([["0"], ["1"], ["2"]]);
});

function question(id: string, year: number, prompt: string, choices: Record<string, string>, answers: string[]): PilotQuestion {
  return {
    id, sitting: { id: String(year), year, kind: "sitting", label: String(year) },
    date: "", subject: "gakka", domain: "", number: 1, prompt, original: "", conditions: [],
    choices, choiceLabels: {}, answers, ambiguousAnswers: false, explanation: "", choiceExplanations: {},
    truth: {}, figures: [], figureRequired: false, href: "", source: "", tags: [], hash: id,
  };
}

it("単位と表記をそろえ、設問で指定された高さと幅は区別する", () => {
  expect(normalizeAutomotiveStatement("ディーゼル・エンジンは、３.８ mで止まる。"))
    .toBe(normalizeAutomotiveStatement("ジーゼルエンジンは3.8mで止まる。"));
  expect(normalizeAutomotiveStatement("３．８ m")).not.toBe(normalizeAutomotiveStatement("３８ m"));
  const limit = (id: string, year: number, dimension: string, value: string) =>
    question(id, year, `自動車の${dimension}の基準として、適切なものはどれか。`, { ア: value }, ["ア"]);
  const questions = [
    limit("a", 2022, "高さ", "3.8 mを超えてはならない。"),
    limit("b", 2023, "高さ", "３.８mを超えてはならない。"),
    limit("c", 2024, "幅", "3.8mを超えてはならない。"),
  ];
  const rows = questions.map(q => ({ questionId: q.id, ...extractStatements(q) }));
  const reviewed = [{ a: rows[1].statements[0].id, b: rows[2].statements[0].id,
    label: "same_statement" as const, reason: "旧判定" }];
  const result = automotiveStatementMatching(questions, rows, new Map(), reviewed, []);
  expect(result.identical).toEqual([[rows[0].statements[0].id, rows[1].statements[0].id], [rows[2].statements[0].id]]);
  expect(result.counts).toMatchObject({ crossYearExamined: 3, candidateCount: 3 });
});

it("再出題で順番が異なる肢を対応させ、同一実施回の○と×を両方残す", () => {
  const first = "構造が簡単で、きしみ音が発生しやすい。";
  const second = "構造が簡単で、きしみ音が発生しにくい。";
  const prompt = "リーフ・スプリングに関する記述として、適切なものはどれか。";
  const questions = [question("a", 2022, prompt, { ア: first, イ: second }, ["ア"]),
    question("b", 2023, prompt, { ア: second, イ: first }, ["イ"])];
  const rows = questions.map(q => ({ questionId: q.id, ...extractStatements(q) }));
  const result = automotiveStatementMatching(questions, rows, new Map(), [], [["a", "b"]]);
  expect(result.alignment[0].options.map(row => [JSON.parse(row.a)[1], JSON.parse(row.b)[1], row.same]))
    .toEqual([["ア", "イ", true], ["イ", "ア", true]]);
  const computed = calculateFrequency(questions, 2023, 2, [], new Map(), [["a", "b"]],
    rows.flatMap(r => r.statements), result.identical, result.variants, true);
  expect(computed.f).toEqual([[[0, 0], [0, 1], [1, 0], [1, 1]]]);
  expect(computed.rows.map(r => [r.weights.b, r.weights.D])).toEqual([[19, 19], [19, 19]]);
});

it("別の設問に現れる全文一致と運動方向の反転を集計する", () => {
  const sensor = "外気温センサは、サーミスタによって外気温度を検出する。";
  const motion = (kind: string) => `両斜板式のコンプレッサでは、シャフトが回転すると、斜板によってピストンが${kind}運動を行う。`;
  const questions = [
    question("a", 2022, "エアコンの吹き出し温度に関して適切なものはどれか。", { ア: sensor }, ["ア"]),
    question("b", 2023, "オート・エアコンのセンサとして適切なものはどれか。", { ア: sensor }, ["ア"]),
    question("c", 2022, "エアコンに関する記述で誤っているものはどれか。", { ア: motion("円") }, ["ア"]),
    question("d", 2023, "エアコンに関する記述で適切なものはどれか。", { ア: motion("往復") }, ["ア"]),
  ];
  const rows = questions.map(q => ({ questionId: q.id, ...extractStatements(q) }));
  const result = automotiveStatementMatching(questions, rows, new Map(), [], []);
  const id = (i: number) => rows[i].statements[0].id;
  expect(result.identical).toContainEqual([id(0), id(1)]);
  expect(result.variants).toContainEqual([id(2), id(3)]);
  expect(result.identical).not.toContainEqual([id(2), id(3)]);
});

it("灯火の昼夜を区別し、図依存の肢を除いて短い完全文を復元する", () => {
  const lamps = "二輪自動車の制動灯に関する記述として不適切なものはどれか。";
  const lamp = (time: string) => `${time}間にその後方300mから点灯を確認できるものであること。`;
  const questions = [
    question("a", 2022, lamps, { ア: lamp("昼") }, ["ア"]),
    question("b", 2023, lamps, { ア: lamp("夜") }, ["ア"]),
    question("c", 2024, "図の定電圧回路に関する記述として不適切なものはどれか。", {
      ア: "A点の電圧V₂は一定である。", イ: "抵抗R₂を流れる電流I₂は増加する。",
    }, ["ア"]),
    question("d", 2025, "ハロゲンと比べたディスチャージ・ヘッドランプの特徴として適切なものはどれか。", { ア: "発熱が少ない。" }, ["ア"]),
    question("e", 2026, "鉛バッテリの充電について適切なものはどれか。", { ア: "急速充電時の最大電流は、定格容量（Ah）の数値にアンペア（A）を付けた値である。" }, ["ア"]),
    question("f", 2026, "図に示すAT車のDレンジでの自動変速線図に関する記述として適切なものはどれか。", {
      ア: "第1速状態で全開加速したとき、第2速にアップシフトする車速は約50km/hである。",
    }, ["ア"]),
  ];
  const rows = questions.map(q => ({ questionId: q.id, ...extractStatements(q) }));
  const result = automotiveStatementMatching(questions, rows, new Map(), [], []);
  expect(result.variants).not.toContainEqual([rows[0].statements[0].id, rows[1].statements[0].id]);
  expect(rows[2].statements).toHaveLength(0);
  expect(rows[3].statements[0]).toMatchObject({ text: "発熱が少ない。", truth: 1 });
  expect(rows[4].statements[0]).toMatchObject({ truth: 1 });
  expect(rows[5].statements).toHaveLength(0);
});

it("図の噴射ラベルと、図中の型式・構造を補わないと成立しない肢を除く", () => {
  const questions = [
    question("a", 2022, "図のコモンレール式分割噴射に関する記述として適切なものはどれか。", {
      ア: "C噴射はメーン噴射直後に行い、拡散燃焼を促進する。",
      イ: "プレ噴射はメーン噴射に先立ち、着火遅れを短縮する。",
    }, ["イ"]),
    question("b", 2023, "図に示すリヤ・アクスルに関する記述として適切なものはどれか。", {
      ア: "車輪を付けたままアクスル・シャフトを取り外すことができる。",
    }, ["ア"]),
    question("c", 2024, "図に示す鉛バッテリの形式に関する記述として適切なものはどれか。", {
      ア: "アイドリング・ストップ車用バッテリ専用の形式表示である。",
    }, ["ア"]),
    question("d", 2025, "全浮動式リヤ・アクスルに関する記述として適切なものはどれか。", {
      ア: "車輪を付けたままアクスル・シャフトを取り外すことができる。",
    }, ["ア"]),
  ];
  const rows = questions.map(q => ({ questionId: q.id, ...extractStatements(q) }));
  automotiveStatementMatching(questions, rows, new Map(), [], []);
  expect(rows.map(row => row.statements.map(s => s.key))).toEqual([["イ"], [], [], ["ア"]]);
});

it("不凍液の温度条件と共通する判断事項を、いずれも全文一致から区別する", () => {
  const coolant = "不凍液に関する記述として、適切なものはどれか。";
  const engine = "4サイクル・エンジンについて、不適切なものはどれか。";
  const questions = [
    question("a", 2022, coolant, { ア: "不凍液60%の冷却水は、冷却水温度が−30℃になると凍結する。" }, []),
    question("b", 2023, coolant, { ア: "不凍液60%の冷却水は、冷却水温度が－60℃の場合は凍結する。" }, ["ア"]),
    question("c", 2022, engine, { ア: "混合気は、クランクケース内で圧縮されて圧力が上がる。" }, ["ア"]),
    question("d", 2023, engine, { ア: "混合気は、クランクケース内で圧縮された後にシリンダへ送られる。" }, ["ア"]),
  ];
  const rows = questions.map(q => ({ questionId: q.id, ...extractStatements(q) }));
  const id = (i: number) => rows[i].statements[0].id;
  const reviewed = [
    { a: id(0), b: id(1), label: "flip" as const, reason: "旧判定" },
    { a: id(2), b: id(3), label: "same_statement" as const, reason: "旧判定" },
  ];
  const result = automotiveStatementMatching(questions, rows, new Map(), reviewed, []);
  expect(result.identical.every(group => group.length === 1)).toBe(true);
  expect(result.variants).toContainEqual([id(2), id(3)]);
  expect(result.variants).not.toContainEqual([id(0), id(1)]);
  expect(result.decisions.find(row => row.a === id(0) && row.b === id(1))?.scope).toBe("肢の適用条件が異なる");
});
