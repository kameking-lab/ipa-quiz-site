import { describe, expect, it } from "vitest";
import type { PilotQuestion } from "../../scripts/frequency/v2/corpus";
import { occurrenceWeight } from "../../scripts/frequency/v2/levels";
import { correctRejudgeDecisions } from "../../scripts/frequency/v2/rejudge-corrections";
import { buildRevisedData, collectMatches } from "../../scripts/frequency/v2/revised-data";
import type { Truth } from "../../scripts/frequency/v2/statements";

function question(id: string, year: number, sitting = "round1"): PilotQuestion {
  return {
    id, sitting: { id: `${year}/sitting/${sitting}`, year, label: `${year}年度`, kind: "sitting" },
    subject: "gakka", domain: "gakka", number: 1, date: "", prompt: "", original: "", conditions: [],
    choices: { A: "記述" }, choiceLabels: {}, answers: ["A"], ambiguousAnswers: false, explanation: "",
    choiceExplanations: {}, truth: {}, figures: [], figureRequired: false, href: `/${id}`, source: "", tags: [], hash: id,
  };
}

describe("確度つきの頻出度", () => {
  it("公式原本の訂正を再生成時にも適用し、空欄補充同士の再出題と同一論点を維持する", () => {
    const statement = "jidosha-2023-second-2-diesel-q13";
    const fillIn = "jidosha-2024-first-2-diesel-q12";
    const otherFillIn = "jidosha-2025-second-2-diesel-q12";
    const thirdFillIn = "jidosha-2022-first-2-diesel-q13";
    const base = { status: "confirmed", reason: "旧判定" } as const;
    const decisions = [
      { ...base, a: statement, b: fillIn, kind: "C" },
      { ...base, a: otherFillIn, b: statement, kind: "C" },
      { ...base, a: statement, b: thirdFillIn, kind: "C" },
      { ...base, a: statement, b: fillIn, kind: "A" },
      { ...base, a: fillIn, b: otherFillIn, kind: "C" },
    ] as const;
    expect(correctRejudgeDecisions("jidosha-2-diesel", decisions).map(row => row.status))
      .toEqual(["reject", "reject", "reject", "confirmed", "confirmed"]);
    expect(correctRejudgeDecisions("jidosha-2-gasoline", decisions)).toEqual(decisions);
  });

  it("同回の一致は最も強い重み一つだけを使い、二回未満は無得点", () => {
    expect(occurrenceWeight([0, 0], [8, 9, 10], [0, 0])).toBe(0);
    expect(occurrenceWeight([0], [8, 9, 10], [1, 1, 2])).toBe(17.5);
    expect(occurrenceWeight([0, 1], [8, 9, 10], [1, 2])).toBe(22);
    expect(occurrenceWeight([0], [0, 9, 10], [1])).toBe(0);
  });

  it("迷う再出題候補を採点しても根拠・回数・反転には使わない", () => {
    const questions = [question("a", 2024), question("b", 2025), question("c", 2026)];
    const { set, byQuestion } = collectMatches(questions);
    set("C", { id: "a" }, { id: "b" }, 0.5, "図未確認");
    set("A", { id: "a" }, { id: "c" }, 1, "原文票");
    set("B-flip", { id: "b", key: "A" }, { id: "c", key: "A" }, 0.5, "原文照合待ち");
    const truth = new Map<string, Map<string, Truth>>([
      ["b", new Map([["A", 0]])], ["c", new Map([["A", 1]])],
    ]);
    const { data, audit, boundaries } = buildRevisedData(questions, 2026, 3, byQuestion(), new Map(), truth, new Set());
    expect(data.q.a.p).toBe(252);
    expect(data.q.a.display.evidence?.line).toBe("2026年度 学科 問1と同じ論点");
    expect(data.q.b.p).toBe(296);
    expect(data.q.b.display).toEqual({ choices: {} });
    expect(audit.find(row => row.questionId === "b")?.uncertain).toHaveLength(2);
    expect(boundaries.uncertainMatches).toBe(2);
  });

  it("肢表示の○×は確認した別実施回から数え、同じ回に両方あっても総数は一回", () => {
    const questions = [question("a", 2024), question("b", 2025), question("d", 2025), question("c", 2026)];
    const { set, byQuestion } = collectMatches(questions);
    set("B-flip", { id: "a", key: "A" }, { id: "b", key: "A" }, 1, "原文票");
    set("B-exact", { id: "a", key: "A" }, { id: "d", key: "A" }, 1, "原文票");
    set("B-flip", { id: "a", key: "A" }, { id: "c", key: "A" }, 0.5, "原文照合待ち");
    const truth = new Map(questions.map(q => [q.id, new Map<string, Truth>([["A", q.id === "b" || q.id === "c" ? 0 : 1]])]));
    const { data } = buildRevisedData(questions, 2026, 3, byQuestion(), new Map(), truth, new Set());
    expect(data.q.a.display.choices.A).toEqual({
      same: 2, judgments: 2, flip: true, truth: { yes: 2, no: 1 }, line: "同じ判断が2回・正誤の反転あり　○2回・×1回",
    });
    expect(data.q.c.display.choices).toEqual({});
  });

  it("同点は試験年度と実施回の降順に並べる", () => {
    const questions = [question("a", 2026), question("b", 2026, "round2"), question("c", 2024), question("d", 2025)];
    const { data } = buildRevisedData(questions, 2026, 3, new Map(), new Map(), new Map(), new Set());
    expect(data.order).toEqual(["b", "a", "d", "c"]);
    expect(data.k).toBe(0);
  });

  it("過年度問題は窓内の他の1回から加点し、窓内問題には過年度の重みを加えない", () => {
    const questions = [question("old", 2020), question("a", 2021), question("b", 2024), question("c", 2025)];
    const { set, byQuestion } = collectMatches(questions);
    set("A", { id: "old" }, { id: "a" }, 1, "原文票");
    set("B-variant", { id: "old", key: "A" }, { id: "b", key: "A" }, 1, "原文票");
    set("C", { id: "old" }, { id: "c" }, 0.5, "図未確認");
    const truth = new Map(questions.map(q => [q.id, new Map<string, Truth>([["A", 1]])]));
    const { data, audit } = buildRevisedData(questions, 2025, 4, byQuestion(), new Map(), truth, new Set());
    expect(audit.find(row => row.questionId === "old")?.weightedSums).toEqual({ A: 6, B: 9, C: 5, D: 25 });
    expect(data.q.old.p).toBe(176);
    expect(data.q.old.display.choices.A.judgments).toBe(1);
    expect(data.q.old.display.evidence?.source.questionId).toBe("b");
    for (const id of ["a", "b", "c"]) {
      expect(data.q[id].p).toBe(0);
      expect(data.q[id].display).toEqual({ choices: {} });
    }
    expect(audit.find(row => row.questionId === "old")?.scoringSources).toEqual(["existing-ambiguous", "existing-confirmed"]);
  });

  it("judgeの両方向の加点を反映し、既存確定と矛盾する判定を数える", () => {
    const questions = [question("a", 2023), question("b", 2024), question("c", 2025), question("d", 2025, "round2")];
    const collector = collectMatches(questions);
    collector.set("B-exact", { id: "a", key: "A" }, { id: "b", key: "A" }, 1, "既存");
    collector.reject("A", { id: "a" }, { id: "d" }, "既存否定");
    const truth = new Map(questions.map(q => [q.id, new Map<string, Truth>([["A", 1]])]));
    const judge = collector.mergeJudge([
      { a: "b", b: "a", aKey: "A", bKey: "A", kind: "B-flip", status: "confirmed", reason: "反転" },
      { a: "d", b: "a", kind: "A", status: "ambiguous", reason: "迷う論点" },
      { a: "a", b: "c", kind: "A", status: "confirmed", reason: "論点一致" },
      { a: "a", b: "d", kind: "C", status: "ambiguous", reason: "図未確認" },
    ], "judge.jsonl", truth, new Map());
    expect(judge).toMatchObject({ total: 4, conflictCount: 2, confirmed: 1, ambiguous: 1, redundant: 0 });
    const matches = collector.byQuestion();
    expect(matches.get("a")).toMatchObject([
      { kind: "B-exact", weight: 1, provenance: "existing-confirmed" },
      { partnerId: "c", kind: "A", weight: 1, provenance: "judge-confirmed" },
      { partnerId: "d", kind: "C", weight: 0.5, provenance: "judge-ambiguous" },
    ]);
    expect(matches.get("c")).toMatchObject([{ partnerId: "a", weight: 1 }]);
    expect(matches.get("d")).toMatchObject([{ partnerId: "a", weight: 0.5 }]);
    const { audit } = buildRevisedData(questions, 2025, 3, matches, new Map(), truth, new Set());
    expect(audit.find(row => row.questionId === "a")?.scoringSources).toEqual([
      "existing-confirmed", "judge-ambiguous", "judge-confirmed",
    ]);
  });

  it("judgeの同記述と反転を採点し、確定した記述のみ表示する", () => {
    const questions = [question("a", 2023), question("b", 2024), question("c", 2025)];
    const collector = collectMatches(questions);
    collector.set("B-variant", { id: "a", key: "A" }, { id: "b", key: "A" }, 0.5, "既存保留");
    const truth = new Map(questions.map(q => [q.id, new Map<string, Truth>([["A", q.id === "c" ? 0 : 1]])]));
    const statements = new Map([['["a","A"]', "同じ記述"], ['["b","A"]', "同じ記述"]]);
    const judge = collector.mergeJudge([
      { a: "b", b: "a", aKey: "A", bKey: "A", kind: "B-same", status: "confirmed", reason: "同文" },
      { a: "c", b: "a", aKey: "A", bKey: "A", kind: "B-flip", status: "ambiguous", reason: "反転候補" },
    ], "judge.jsonl", truth, statements);
    expect(judge).toMatchObject({ confirmed: 1, ambiguous: 1, conflictCount: 0 });
    const { data } = buildRevisedData(questions, 2025, 3, collector.byQuestion(), new Map(), truth, new Set());
    expect(data.q.a.p).toBe(163);
    expect(data.q.a.display.choices.A).toMatchObject({ same: 2, judgments: 2, flip: false, truth: { yes: 2, no: 0 } });
    expect(data.q.c.p).toBe(104);
    expect(data.q.c.display).toEqual({ choices: {} });
  });

  it("再判定だけで一致を置き換え、棄却・未掲載・半重みと反転を両方向に反映する", () => {
    const questions = [question("a", 2022), question("b", 2023), question("c", 2024), question("d", 2025)];
    const collector = collectMatches(questions);
    collector.set("A", { id: "a" }, { id: "b" }, 1, "旧確定");
    collector.set("C", { id: "a" }, { id: "c" }, 1, "旧確定");
    collector.mergeJudge([
      { a: "a", b: "d", kind: "A", status: "confirmed", reason: "旧judge" },
    ], "judge", new Map(), new Map());
    collector.reject("B-flip", { id: "a", key: "A" }, { id: "c", key: "A" }, "旧棄却");
    const truth = new Map(questions.map(q => [q.id, new Map<string, Truth>([["A", q.id === "c" ? 0 : 1]])]));
    const rejudge = collector.replaceWithRejudge([
      { a: "a", b: "b", aKey: "", bKey: "", kind: "A", status: "ambiguous", reason: "条件に留保" },
      { a: "c", b: "a", kind: "C", status: "reject", reason: "別問題" },
      { a: "a", b: "c", aKey: "A", bKey: "A", kind: "B-flip", status: "confirmed", reason: "正誤反転" },
      { a: "c", b: "a", aKey: "A", bKey: "A", kind: "B-same", status: "reject", reason: "同義ではない" },
    ], "rejudge.jsonl", truth, new Map());
    expect(rejudge).toEqual({ total: 4, confirmed: 1, ambiguous: 1, reject: 2 });
    const matches = collector.byQuestion();
    expect(matches.get("a")).toMatchObject([
      { partnerId: "b", kind: "A", weight: 0.5, provenance: "rejudge-ambiguous" },
      { partnerId: "c", kind: "B-flip", weight: 1, provenance: "rejudge-confirmed" },
    ]);
    expect(matches.get("b")).toMatchObject([{ partnerId: "a", weight: 0.5 }]);
    expect(matches.get("c")).toMatchObject([{ partnerId: "a", kind: "B-flip", weight: 1 }]);
    expect(matches.get("d")).toEqual([]);
    const { data } = buildRevisedData(questions, 2025, 4, matches, new Map(), truth, new Set());
    expect(data.q.b.p).toBeGreaterThan(0);
    expect(data.q.b.display).toEqual({ choices: {} });
    expect(data.q.a.display.choices.A).toMatchObject({ flip: true, judgments: 2 });
    expect(data.q.d.p).toBe(0);
  });
});

it("実収録2年度は段階対象、1年度は段階と根拠表示を抑える", () => {
  const questions = Array.from({ length: 12 }, (_, i) => question(String(i), i % 2 ? 2025 : 2023));
  const collector = collectMatches(questions);
  for (let i = 0; i < 6; i += 2) collector.set("A", { id: String(i) }, { id: String(i + 1) }, 1, "原文");
  for (let i = 6; i < 12; i += 2) collector.set("C", { id: String(i) }, { id: String(i + 1) }, 1, "原文");
  const { data } = buildRevisedData(questions, 2025, 2, collector.byQuestion(), new Map(), new Map(), new Set());
  expect(data.d5).toBe(2);
  expect(data.k).toBe(2);
  expect(data.q["0"].l).toBe(1);
  expect(data.q["6"].l).toBe(2);
  const sameYear = questions.map((q, i) => question(q.id, 2025, i % 2 ? "round1" : "round2"));
  const single = buildRevisedData(sameYear, 2025, 1, collector.byQuestion(), new Map(), new Map(), new Set());
  expect(single.data.d5).toBe(1);
  expect(single.data.k).toBe(0);
  expect(single.data.q["6"]).toMatchObject({ l: null, display: { choices: {} } });
  expect(single.data.q["6"].display.evidence).toBeUndefined();
});

it("0点がちょうど半数の資格では0点の問題を段階なしで末尾に並べる", () => {
  const questions = Array.from({ length: 24 }, (_, i) => question(String(i), i % 2 ? 2025 : 2024));
  const collector = collectMatches(questions);
  for (let i = 0; i < 6; i += 2) collector.set("A", { id: String(i) }, { id: String(i + 1) }, 1, "原文");
  for (let i = 6; i < 12; i += 2) collector.set("C", { id: String(i) }, { id: String(i + 1) }, 1, "原文");
  const result = buildRevisedData(questions, 2025, 2, collector.byQuestion(), new Map(), new Map(), new Set());
  expect(result.boundaries).toMatchObject({ zero: 12, gradedTotal: 12, unlevelled: 12, levelCount: 2 });
  expect(result.data.q["12"]).toMatchObject({ p: 0, l: null, display: { choices: {} } });
  expect(result.data.q["12"].display.evidence).toBeUndefined();
  expect(result.audit.slice(-12).every(row => row.points === 0 && row.level === null)).toBe(true);
});
