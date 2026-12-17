import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { prepareCorpus } from "../../../scripts/frequency/general/corpus";
import { discoverCandidates } from "../../../scripts/frequency/general/candidates";
import { combinationStatements, discoverAdditionalCandidates } from "../../../scripts/frequency/general/additional";
import { mergeCandidateLedgers, scoreJudgments, type PairJudgment } from "../../../scripts/frequency/general/judgments";

function question(id: string, year: number, changes: Partial<Question> = {}): Question {
  return {
    id, exam: "fe", year, season: "spring", session: "am", qNumber: 1, type: "multiple-choice",
    category: "セキュリティ", topicTags: ["認証"], difficulty: 3,
    question: "多要素認証の説明として適切なものはどれか。",
    choices: { ア: "知識と所持という異なる要素を組み合わせる。", イ: "同じパスワードを二度入力する。" },
    answer: "ア", explanation: "知識と所持のように異なる要素が必要。", hasImage: false,
    sourcePdfUrl: `https://example.test/${year}.pdf`, license: "IPA-public", ...changes,
  };
}

const confirmed = { status: "confirmed", reason: "同じ要素の組合せを求める原文と全肢が一致" } as const;

describe("汎用頻出度", () => {
  it("追加探索は定義の逆向き・組合せの原記述を候補にし、既存ハッシュと比較範囲を守る", () => {
    const description = "企業が許可した私物の携帯端末を業務に利用すること";
    const old = question("old", 2018, { question: "BYODの説明として適切なものはどれか。",
      choices: { ア: description, イ: "社内ネットワークの配線" }, explanation: description });
    const inverse = question("inverse", 2025, { question: description + "を何と呼ぶか。",
      choices: { ア: "BYOD", イ: "ERP" }, explanation: "BYODとは" + description });
    const combination = question("combo", 2026, {
      question: "適切な記述だけを選べ。\na " + description + "。\nb 青色のペンを使う。",
      choices: { ア: "a", イ: "b", ウ: "a, b" }, explanation: "",
    });
    const corpus = prepareCorpus("fe", [old, inverse, combination,
      { ...inverse, id: "same-run", qNumber: 2 },
      { ...inverse, id: "other-subject", session: "pm" },
      { ...old, id: "outside", year: 2017 }]);
    const byId = new Map(corpus.questions.map(q => [q.id, q]));
    expect(combinationStatements(byId.get("combo")!)).toContain(description + "。");
    const extra = discoverAdditionalCandidates(corpus.questions, corpus.y, [], 4);
    expect(extra).toEqual(expect.arrayContaining([
      expect.objectContaining({ a: "inverse", b: "old" }),
      expect.objectContaining({ a: "combo", b: "old" }),
    ]));
    expect(extra.every(p => p.inputHashes[0] === byId.get(p.a)?.hash && p.inputHashes[1] === byId.get(p.b)?.hash)).toBe(true);
    expect(extra.some(p => p.a === "other-subject" || p.b === "other-subject")).toBe(false);
    expect(extra.some(p => p.a === "inverse" && p.b === "same-run")).toBe(false);
    expect(extra.some(p => p.a === "old" && p.b === "outside")).toBe(false);
    const remaining = discoverAdditionalCandidates(corpus.questions, corpus.y, extra, 4);
    expect(remaining).toEqual([]);
    expect(discoverAdditionalCandidates(corpus.questions, corpus.y, [], 1).length).toBeLessThanOrEqual(corpus.questions.length);
    expect(discoverAdditionalCandidates(corpus.questions, corpus.y, [], 4)).toEqual(extra);
  });

  it("既存・追加の判定台帳を検証してから一緒に採点する", async () => {
    const corpus = prepareCorpus("fe", [question("a", 2018), question("b", 2025), question("c", 2026)]);
    const { pairs } = await discoverCandidates(corpus, process.cwd());
    const judgments: PairJudgment[] = pairs.map(pair => ({
      a: pair.a, b: pair.b, inputHashes: pair.inputHashes, aRule: "認証要素", bRule: "認証要素",
      figureEvidence: "図なし", A: confirmed, C: confirmed,
      B: pair.statements.map(([aKey, bKey]) => ({ aKey, bKey, kind: "B-same", ...confirmed })),
    }));
    const base = pairs.slice(0, 1);
    const added = pairs.slice(1);
    const merged = mergeCandidateLedgers(base, judgments.slice(0, 1), added, judgments.slice(1));
    expect(scoreJudgments(corpus, merged.pairs, merged.judgments, "merged").data).toEqual(
      scoreJudgments(corpus, pairs, judgments, "merged").data);
    expect(() => mergeCandidateLedgers(base, judgments.slice(0, 1), base, judgments.slice(0, 1))).toThrow("重複");
    expect(() => mergeCandidateLedgers(base, judgments.slice(0, 1), added, [])).toThrow("未判定");
    expect(() => mergeCandidateLedgers(base, judgments.slice(1), added, judgments.slice(0, 1))).toThrow("不一致");
    const wrongHash = mergeCandidateLedgers(base, judgments.slice(0, 1), added,
      [{ ...judgments[1], inputHashes: ["wrong", "wrong"] }, ...judgments.slice(2)]);
    expect(() => scoreJudgments(corpus, wrongHash.pairs, wrongHash.judgments, "merged")).toThrow("入力ハッシュ");
  });
  it("年度別CBT公開問題を年度1回と数え、旧午前と科目Aを分ける", async () => {
    const corpus = prepareCorpus("fe", [question("old", 2019), question("release", 2026, { season: "cbt", session: "kamoku-a" }),
      question("release2", 2026, { season: "cbt", session: "kamoku-a", publicationVersion: "another" })]);
    expect(corpus).toMatchObject({ y: 2026, d5: 1, dAll: 2 });
    expect(corpus.inventory.find(item => item.id === "release")?.sitting).toMatchObject({ id: "2026/sitting/cbt-public-set", kind: "sitting" });
    expect(corpus.inventory.find(item => item.id === "release2")?.sitting).toEqual(corpus.inventory.find(item => item.id === "release")?.sitting);
    expect((await discoverCandidates(corpus, process.cwd())).pairs).toEqual([]);
    const result = scoreJudgments(corpus, [], [], "judge/test.jsonl");
    expect(result.data).toMatchObject({ d5: 1, k: 0, q: { old: { p: 0, l: null, display: { choices: {} } } } });
  });

  it("候補は同一科目かつ別実施回・窓内相手を含む。全件判定と原文ハッシュを検証して両方向を採点する", async () => {
    const corpus = prepareCorpus("fe", [question("old", 2019), question("a", 2025),
      question("same-run", 2025, { qNumber: 2 }), question("other-subject", 2025, { session: "pm" })]);
    const { pairs } = await discoverCandidates(corpus, process.cwd());
    expect(pairs.map(({ a, b }) => [a, b])).toEqual([["a", "old"], ["old", "same-run"]]);
    const judgments: PairJudgment[] = pairs.map(pair => ({
      a: pair.a, b: pair.b, inputHashes: pair.inputHashes, aRule: "異なる認証要素を組み合わせる",
      bRule: "異なる認証要素を組み合わせる", figureEvidence: "両問とも図表なし", A: confirmed,
      C: { status: "ambiguous", reason: "原本の表記差の確認待ち" },
      B: pair.statements.map(([aKey, bKey]) => ({ aKey, bKey, kind: "B-same", ...confirmed })),
    }));
    expect(() => scoreJudgments(corpus, pairs, judgments.slice(1), "judge/test.jsonl")).toThrow("未判定の候補");
    expect(() => scoreJudgments(corpus, pairs, [{ ...judgments[0], inputHashes: ["wrong", "wrong"] }, judgments[1]], "judge/test.jsonl")).toThrow("入力ハッシュ");
    const result = scoreJudgments(corpus, pairs, judgments, "judge/test.jsonl");
    expect(result.data.q.old.p).toBeGreaterThan(0);
    expect(result.data.q.a.p).toBe(0);
    expect(result.data.q["same-run"].p).toBe(0);
    expect(result.data.q["other-subject"].p).toBe(0);
    expect(result.audit.find(row => row.questionId === "old")?.weightedSums).toMatchObject({ A: 10, C: 5, D: 10 });
    expect(result.data.k).toBe(0);
    expect(result.data.q.old.display).toEqual({ choices: {} });
  });

  it("CBTでない公開問題が実施回不明の場合は空の画面データを出す", () => {
    const corpus = prepareCorpus("fe", [question("release", 2020, { season: "published" })]);
    const result = scoreJudgments(corpus, [], [], "judge/test.jsonl");
    expect(result.data).toMatchObject({ d5: 0, k: 0, order: [], q: {} });
    expect(result.audit).toEqual([]);
  });

  it("top-k は両端の上位候補の和集合を残し、タグだけの組を除く", async () => {
    const similar = ["a", "b", "c", "d"].map((id, i) => question(id, 2022 + i, {
      choices: { ア: id.repeat(3), イ: id.toUpperCase().repeat(3) + "z" }, explanation: "",
    }));
    const corpus = prepareCorpus("fe", [...similar, question("tag-only", 2026, {
      question: "火山噴火予測", choices: { ア: "溶岩", イ: "地震" }, explanation: "",
    })]);
    const all = await discoverCandidates(corpus, process.cwd());
    expect(all.pairs).toHaveLength(10);
    const filtered = await discoverCandidates(corpus, process.cwd(), { topK: 1, answerGroupMax: 1 });
    expect(filtered.pairs.map(({ a, b, sources }) => [a, b, sources])).toEqual(
      ["b", "c", "d"].map(id => ["a", id, ["本文・正答・全肢の類似"]]),
    );
  });

  it("正答グループの上限にかかわらず厳密な全文一致を残す", async () => {
    const corpus = prepareCorpus("fe", ["a", "b", "c", "d"].map((id, i) => question(id, 2022 + i)));
    const result = await discoverCandidates(corpus, process.cwd(), { topK: 1, answerGroupMax: 2 });
    expect(result.pairs).toHaveLength(6);
    for (const pair of result.pairs) {
      expect(pair.sources).toContain("原文・全肢・正答一致候補");
      expect(pair.sources).not.toContain("正答表現一致候補");
      expect(pair.sources).not.toContain("論点タグ一致候補");
    }
    const groupLimited = await discoverCandidates(corpus, process.cwd(), { answerGroupMax: 3 });
    expect(groupLimited.pairs.every(pair => pair.sources.includes("論点タグ一致候補"))).toBe(true);
    expect(groupLimited.pairs.every(pair => !pair.sources.includes("正答表現一致候補"))).toBe(true);
    const atLimit = await discoverCandidates(corpus, process.cwd(), { answerGroupMax: 4 });
    expect(atLimit.pairs.every(pair => pair.sources.includes("正答表現一致候補"))).toBe(true);
  });

  it("原記述の上位は肢の本数でなく異なる相手の問で数える", async () => {
    const corpus = prepareCorpus("fe", ["火山", "海岸", "河川", "森林"].map((word, i) =>
      question(String.fromCharCode(97 + i), 2022 + i, {
        question: word,
        choices: { ア: word, イ: "知識と所持という異なる要素を組み合わせる。", ウ: "同じパスワードを二度入力する。" },
      })));
    const result = await discoverCandidates(corpus, process.cwd(), { topK: 1, answerGroupMax: 1 });
    const statements = result.pairs.filter(pair => pair.sources.includes("原記述類似"));
    expect(statements.map(({ a, b }) => [a, b])).toEqual([["a", "b"], ["a", "c"], ["a", "d"]]);
    expect(statements.every(pair => pair.statements.some(([a, b]) => a === "イ" && b === "イ") &&
      pair.statements.some(([a, b]) => a === "ウ" && b === "ウ"))).toBe(true);
  });

  it("ipの2009～2020年度は春秋を別実施回として保持する", () => {
    const corpus = prepareCorpus("ip", [question("spring", 2020, { exam: "ip" }),
      question("autumn", 2020, { exam: "ip", season: "autumn" }),
      question("release", 2026, { exam: "ip", season: "cbt" })]);
    expect(corpus.inventory.map(row => row.sitting.id)).toEqual([
      "2020/sitting/autumn", "2026/sitting/cbt-public-set", "2020/sitting/spring",
    ]);
  });

  it("0点半数以上では正の得点の順位だけで段階を作る", () => {
    const raw = [0, 1, 2].flatMap(i => [question(`a${i}`, 2018), question(`b${i}`, 2025),
      question(`c${i}`, 2018), question(`d${i}`, 2026)]);
    const obsolete = Array.from({ length: 30 }, (_, i) => question(`obsolete${i}`, i === 0 ? 2026 : 2019, { session: "pm" }));
    const corpus = prepareCorpus("fe", [...raw, ...obsolete]);
    const byId = new Map(corpus.questions.map(q => [q.id, q]));
    const pairs = [0, 1, 2].flatMap(i => [[`a${i}`, `b${i}`], [`c${i}`, `d${i}`]]).map(([a, b]) => ({
      a, b, inputHashes: [byId.get(a)!.hash, byId.get(b)!.hash] as [string, string], sources: ["本文類似"], statements: [],
    }));
    const judgments: PairJudgment[] = pairs.map(pair => ({
      a: pair.a, b: pair.b, inputHashes: pair.inputHashes, aRule: "多要素認証", bRule: "多要素認証",
      figureEvidence: "図表なし", A: confirmed,
      C: pair.a.startsWith("a") ? confirmed : { status: "reject", reason: "別の設問条件" }, B: [],
    }));
    const { data, boundaries } = scoreJudgments(corpus, pairs, judgments, "judge/test.jsonl");
    expect(data.d5).toBe(2);
    expect(data.k).toBe(2);
    expect(boundaries.distribution.map(row => [row.level, row.count])).toEqual([[2, 3], [1, 3], [null, 36]]);
    expect(data.q.obsolete0.l).toBeNull();
    expect(data.q.a0.p).toBe(237);
    expect(data.q.c0.p).toBe(53);
    expect(data.q.b0).toMatchObject({ l: null, p: 0, display: { choices: {} } });
  });
});
