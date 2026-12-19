import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { prepareCorpus } from "../../../scripts/frequency/general/corpus";
import { extractCombinationStatements } from "../../../scripts/frequency/general/combinations";
import { statementsFor, type CandidatePair } from "../../../scripts/frequency/general/candidates";
import { discoverItemCandidates, itemGrams, itemSearchSource } from "../../../scripts/frequency/general/item-search";
import { mergeCandidateLedgers, scoreJudgments, type PairJudgment } from "../../../scripts/frequency/general/judgments";
import { extraDirectories, jsonl, readExtraLedger } from "../../../scripts/frequency/general/ledgers";

const first = "購入者に医薬品の注意事項を十分に伝える必要がある。";
const second = "医薬品はすべての患者に同じ効果をもたらす。";
const question = (id: string, year: number, changes: Partial<Question> = {}): Question => ({
  id, exam: "fe", year, season: "spring", session: "am", qNumber: 1, type: "multiple-choice",
  category: "テスト", topicTags: [], difficulty: 3, question: "正しい記述の組合せを選べ。\nａ　" + first + "\nｂ　" + second,
  choices: { ア: "（ａ）", イ: "（ｂ）", ウ: "（ａ、ｂ）" }, answer: "ア", explanation: "", hasImage: false,
  sourcePdfUrl: "https://example.test/source.pdf", license: "IPA-public", ...changes,
});
const statements = (q: Question) => extractCombinationStatements(prepareCorpus("fe", [q]).questions[0])
  .map(({ key, text, truth }) => ({ key, text, truth }));
const rejected = { status: "reject", reason: "異なる論点" } as const;
const confirmed = { status: "confirmed", reason: "同じ原記述" } as const;
const judge = (pair: CandidatePair): PairJudgment => ({ a: pair.a, b: pair.b, inputHashes: pair.inputHashes,
  aRule: "判断", bRule: "判断", figureEvidence: "図なし", A: rejected, C: rejected,
  B: pair.statements.map(([aKey, bKey]) => ({ aKey, bKey, kind: "B-same", ...rejected })) });

describe("組合せ原記述と検品方式の項目検索", () => {
  it("全角英字の選択組合せ、否定の設問、あいまいな正答から原記述の正誤を決める", () => {
    const q = question("a", 2025);
    expect(statements(q)).toEqual([{ key: "a", text: first, truth: 1 }, { key: "b", text: second, truth: 0 }]);
    expect(statements({ ...q, question: q.question.replace("正しい", "誤っている") }).map(s => s.truth)).toEqual([0, 1]);
    expect(statements({ ...q, answer: ["ア", "イ"] }).map(s => s.truth)).toEqual([null, null]);
    expect(statements({ ...q, choices: { ア: "1個", イ: "2個" } }).map(s => s.truth)).toEqual([null, null]);
  });

  it("大文字、カナ、丸数字と正誤の並び、ラベルが選択肢と重なる場合を扱う", () => {
    const q = question("a", 2025);
    for (const [labels, choices, keys] of [
      [["Ａ", "Ｂ"], { ア: "Ａ○ Ｂ×", イ: "Ａ× Ｂ○" }, ["A", "B"]],
      [["ア", "イ"], { ア: "ア:正 イ:誤", イ: "ア:誤 イ:正" }, ["記述:ア", "記述:イ"]],
      [["①", "②"], { ア: "正 / 誤", イ: "誤 / 正" }, ["①", "②"]],
      [["Ａ", "Ｂ"], { ア: "① Aのみ正しい", イ: "② Bのみ正しい", ウ: "③ AもBも正しい", エ: "④ AもBも正しくない" }, ["A", "B"]],
    ] as const) {
      const found = statements({ ...q, question: `正誤の組合せを選べ。\n${labels[0]} ${first}\n${labels[1]} ${second}`, choices });
      expect(found.map(s => s.key)).toEqual(keys);
      expect(found.map(s => s.truth)).toEqual([1, 0]);
    }
    expect(statements({ ...q, question: `空欄に当てはまる語群の組合せを選べ。\nＡ ${first}\nＢ ${second}`,
      choices: { ア: "Ａア Ｂイ", イ: "Ａイ Ｂア" } })).toEqual([]);
  });

  it("原記述キーを既存の選択肢と区別し、B判定で直接参照できる", () => {
    const corpus = prepareCorpus("fe", [question("a", 2024), question("b", 2025)]);
    expect(statementsFor(corpus).truth.get("a")?.has("a")).toBe(false);
    expect(statementsFor(corpus, true).truth.get("a")?.get("a")).toBe(1);
    const pair: CandidatePair = { a: "a", b: "b", inputHashes: [corpus.questions[0].hash, corpus.questions[1].hash],
      sources: [itemSearchSource], statements: [["a", "a"]] };
    const judgment = { ...judge(pair), B: [{ aKey: "a", bKey: "a", kind: "B-same" as const, ...confirmed }] };
    const result = scoreJudgments(corpus, [pair], [judgment], "test");
    expect(result.data.q.a.bKind).toBe("combination");
    expect(result.audit.find(row => row.questionId === "a")?.confirmed).toEqual(expect.arrayContaining([expect.objectContaining({ key: "a", kind: "B-exact" })]));
  });

  it("検品と同じ正規化・2/3gram、本文中の一文と相手の解説、組合せのキー対を検索する", () => {
    expect([...itemGrams("ＡＢ・ＣＤ")].sort()).toEqual(["ab", "abc", "bc", "bcd", "cd"]);
    const corpus = prepareCorpus("fe", [question("a", 2018), question("b", 2025, { question: "ある疾病について正しい組合せを選べ。\na " + first + "\nb " + second }),
      question("c", 2026, { question: "全く別の設問。", choices: { ア: "資料", イ: "方法" }, explanation: first }),
      question("d", 2026, { session: "pm", explanation: first }), question("older", 2017)]);
    const records = corpus.rows.map((row, i) => ({ prepared: corpus.questions[i], original: row.question }));
    const base: CandidatePair = { a: "a", b: "c", inputHashes: [corpus.questions[0].hash, corpus.questions[2].hash], sources: [], statements: [] };
    const found = discoverItemCandidates(records, corpus.y, [base], 2);
    expect(found.pairs.some(p => p.a === "a" && p.b === "c")).toBe(false);
    expect(found.pairs.some(p => p.a === "a" && p.b === "b" && p.statements.some(([a, b]) => a === "a" && b === "a"))).toBe(true);
    expect(found.pairs.some(p => p.a === "b" && p.b === "c")).toBe(true);
    expect(found.pairs.every(p => p.a !== "d" && p.b !== "d" && !(p.a === "a" && p.b === "older"))).toBe(true);
    expect(found.combinations).toBeGreaterThan(0);
  });

  it("複数追加ディレクトリの台帳を指定順に読む。重複・不足・数の不一致は拒否する", async () => {
    const root = await mkdtemp(join(tmpdir(), "item-search-test-"));
    try {
      const corpus = prepareCorpus("fe", [question("a", 2023), question("b", 2024), question("c", 2025)]);
      const records = corpus.rows.map((row, i) => ({ prepared: corpus.questions[i], original: row.question }));
      const { pairs } = discoverItemCandidates(records, corpus.y, [], 3);
      expect(pairs).toHaveLength(3);
      const dirs = ["candidate-1", "candidate-2", "judge-1", "judge-2"].map(name => join(root, name));
      await Promise.all(dirs.map(dir => mkdir(dir)));
      for (let i = 0; i < 2; i++) {
        await writeFile(join(dirs[i], "fe.jsonl"), jsonl([pairs[i + 1]]));
        await writeFile(join(dirs[i + 2], "fe.jsonl"), jsonl([judge(pairs[i + 1])]));
      }
      const extra = extraDirectories(dirs.slice(0, 2).join(","), dirs.slice(2).join(","));
      let merged = { pairs: [pairs[0]], judgments: [judge(pairs[0])] };
      for (const dir of extra) {
        const ledger = await readExtraLedger("fe", dir.candidateDir, dir.judgeDir);
        merged = mergeCandidateLedgers(merged.pairs, merged.judgments, ledger.pairs, ledger.judgments);
      }
      expect(merged.pairs).toEqual(pairs);
      expect(() => extraDirectories(dirs.slice(0, 2).join(","), dirs[2])).toThrow("不一致");
      expect(() => mergeCandidateLedgers(merged.pairs, merged.judgments, [pairs[2]], [judge(pairs[2])])).toThrow("重複");
      expect(() => mergeCandidateLedgers(merged.pairs, merged.judgments, [pairs[2]], [])).toThrow("未判定");
      expect(() => scoreJudgments(corpus, merged.pairs, merged.judgments, "test")).not.toThrow();
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
