import { mkdtemp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { batchDigest } from "../../../scripts/frequency/candidates";
import { prepareCorpus } from "../../../scripts/frequency/general/corpus";
import { formatPlan, parsePlan, planChunks } from "../../../scripts/frequency/general/chunk-plan";
import { collectChunkReviews, consolidateMatches, mergeChunkLedgers, mergeExam, type ChunkMatch } from "../../../scripts/frequency/general/chunk-merge";
import { rankQuestionItems, itemSearchSource } from "../../../scripts/frequency/general/item-search";
import { scoreJudgments, type PairJudgment } from "../../../scripts/frequency/general/judgments";
import type { CandidatePair } from "../../../scripts/frequency/general/candidates";
import { json, jsonl } from "../../../scripts/frequency/general/ledgers";

const claim = "医薬品の注意事項を購入者に十分に伝える必要がある";
const question = (id: string, year: number, changes: Partial<Question> = {}): Question => ({
  id, exam: "fe", year, season: "spring", session: "am", qNumber: 1, type: "multiple-choice",
  category: "テスト", topicTags: [], difficulty: 3, question: `${claim}。正しい記述はどれか。`,
  choices: { ア: `${claim}。`, イ: "副作用が発生することはない。" }, answer: "ア", explanation: claim, hasImage: false,
  sourcePdfUrl: "https://example.test/source.pdf", license: "IPA-public", ...changes,
});
const rejected = { status: "reject", reason: "異なる判断" } as const;
const ambiguous = { status: "ambiguous", reason: "判断は共通、適用範囲を留保" } as const;
const confirmed = { status: "confirmed", reason: "同じ判断規則" } as const;
const corpus = prepareCorpus("fe", [question("a", 2023), question("b", 2024), question("c", 2025), question("d", 2026)]);
const pair = (a: string, b: string, statements: [string, string][] = []): CandidatePair => ({ a, b,
  inputHashes: [corpus.questions.find(q => q.id === a)!.hash, corpus.questions.find(q => q.id === b)!.hash],
  sources: ["test"], statements });
const judgment = (p: CandidatePair, A: PairJudgment["A"] = rejected): PairJudgment => ({ a: p.a, b: p.b, inputHashes: p.inputHashes,
  aRule: `規則${p.a}`, bRule: `規則${p.b}`, figureEvidence: "図なし", A, C: rejected,
  B: p.statements.map(([aKey, bKey]) => ({ aKey, bKey, kind: "B-same", ...rejected })) });
const match = (a: string, b: string, A: PairJudgment["A"], correction = false): ChunkMatch => {
  const candidate = pair(a, b);
  return { candidate, judgment: judgment(candidate, A), correction };
};

async function mergeFixture(root: string) {
  for (const n of [2, 3, 5]) for (const dir of ["candidates", "judge"]) await mkdir(join(root, `bundles${n}`, dir), { recursive: true });
  await mkdir(join(root, "bundles5", "plan"), { recursive: true });
  await mkdir(join(root, "bundles5", "out", "fe"), { recursive: true });
  const base = [pair("a", "b"), pair("a", "c")];
  const p1 = pair("b", "d");
  const originalCandidates = base.map(p => JSON.stringify(p) + " \n").join("");
  const untouched = JSON.stringify(judgment(base[1])) + " \n";
  const baseJudge = json(judgment(base[0])) + untouched;
  const paths = [2, 3, 5].map(n => [join(root, `bundles${n}`, "candidates", "fe.jsonl"), join(root, `bundles${n}`, "judge", "fe.jsonl")]);
  for (const [i, [c, j]] of paths.entries()) {
    await writeFile(c, [originalCandidates, "", json(p1)][i]);
    await writeFile(j, [baseJudge, "", json(judgment(p1, confirmed))][i]);
  }
  const source = join(root, "bundles2", "candidates");
  await writeFile(join(source, "fe.json"), json({ exam: "fe", y: corpus.y, dAll: corpus.dAll, d5: corpus.d5,
    inventory: corpus.inventory, corpusHash: batchDigest(json([corpus.y, corpus.inventory, corpus.questions])), pairs: 2,
    candidateHash: batchDigest(originalCandidates), eligibleQuestions: corpus.questions.length }));
  await writeFile(join(source, "fe.sources.jsonl"), jsonl(corpus.rows.map((row, i) => ({ prepared: corpus.questions[i], original: row.question }))));
  await writeFile(join(root, "bundles5", "plan", "fe.txt"), formatPlan(planChunks(corpus.questions.map(q => q.id))));
  return { base, originalCandidates, untouched, baseJudge, paths, output: join(root, "bundles5", "out", "fe", "C001.jsonl") };
}

describe("区分の項目順位表と塊計画", () => {
  it("80問を超えない均等な計画を作り、全IDを一度ずつ含める", () => {
    const ids = Array.from({ length: 161 }, (_, i) => `q${i}`);
    const chunks = planChunks(ids);
    expect(chunks.map(c => c.questions.length)).toEqual([53, 54, 54]);
    expect(new Set(chunks.flatMap(c => c.questions))).toEqual(new Set(ids));
    expect(parsePlan(formatPlan(chunks))).toEqual(chunks);
    expect(planChunks([])).toEqual([]);
    expect(() => planChunks(["a", "a"])).toThrow("重複");
    expect(() => parsePlan("C001\ta\nC002\ta\n")).toThrow("重複");
  });

  it("窓内の全問に項目キーを付け、別科目・同実施回・窓外を除外する", () => {
    const q = prepareCorpus("fe", [question("old", 2020), question("a", 2025), question("same", 2025),
      question("b", 2026), question("other", 2026, { session: "pm" })]);
    const rows = rankQuestionItems(q.rows.map((row, i) => ({ prepared: q.questions[i], original: row.question })), q.y, 10);
    expect(rows.map(row => row.questionId)).toEqual(["a", "b", "other", "same"]);
    const items = rows[0].items;
    expect(items.flatMap(item => item.keys)).toEqual(expect.arrayContaining(["all", "stem", "answer", "explanation", "choice:ア", "文:1"]));
    expect(items.flatMap(item => item.partners).every(([id, keys, score]) => id === "b" && keys.length && score > 0 && score <= 1)).toBe(true);
    expect(items.find(item => item.keys.includes("文:1"))!.partners[0]).toEqual(["b", expect.arrayContaining(["文:1"]), 1]);
    expect(rows.find(row => row.questionId === "other")!.items.every(item => !item.partners.length)).toBe(true);
  });

  it("本文の番号を原文と照合し、Bとして採点できる", () => {
    const p = pair("a", "b", [["文:1", "文:1"]]);
    const j: PairJudgment = { ...judgment(p), B: [{ aKey: "文:1", bKey: "文:1", kind: "B-same", ...confirmed, aTruth: 1, bTruth: 1 }] };
    const result = scoreJudgments(corpus, [p], [j], "test");
    expect(result.audit.find(row => row.questionId === "a")!.confirmed).toEqual(expect.arrayContaining([expect.objectContaining({ key: "文:1", kind: "B-exact" })]));
    expect(() => scoreJudgments(corpus, [p], [{ ...j, B: [{ ...j.B[0], aText: "原文にない記述" }] }], "test")).toThrow("本文の転記");
  });
});

describe("塊の合成", () => {
  it("問単位の完了を検証し、未完了は明示した部分合成だけ許す", () => {
    const chunks = parsePlan("C001\ta\tb\n");
    const outputs = new Map([["C001", [{ questionId: "a", matches: [] }]]]);
    expect(() => collectChunkReviews(chunks, outputs, false)).toThrow("未完了");
    expect(collectChunkReviews(chunks, outputs, true)).toMatchObject({ done: 1, total: 2, completedChunks: 0 });
    outputs.get("C001")!.push({ questionId: "a", matches: [] });
    expect(() => collectChunkReviews(chunks, outputs, true)).toThrow("重複");
  });

  it("対象問を含まない判定と原記述の重複・不足を除外しても問は完了する", () => {
    const chunks = parsePlan("C001\ta\tb\n");
    const candidate = pair("a", "b", [["ア", "ア"]]);
    const j = judgment(candidate, confirmed);
    const good = match("b", "a", confirmed);
    const invalid = [
      { match: { candidate, judgment: { ...j, B: [] } }, error: "原記述の重複・不足" },
      { match: { candidate, judgment: { ...j, B: [j.B[0], j.B[0]] } }, error: "原記述の重複・不足" },
      { match: match("c", "d", confirmed), error: "対象問を含まない判定" },
    ];
    for (const row of invalid) {
      const outputs = new Map([["C001", [{ questionId: "a", matches: [row.match, good] }, { questionId: "b", matches: [] }]]]);
      expect(collectChunkReviews(chunks, outputs, false)).toMatchObject({
        done: 2, total: 2, completedChunks: 1, matches: [match("a", "b", confirmed)],
        rejected: [{ chunkId: "C001", questionId: "a", error: expect.stringContaining(row.error), match: row.match }],
      });
    }
  });

  it("両向きの原記述キー・真偽を揃え、確定を優先し、訂正は棄却も優先する", () => {
    const reverse = pair("b", "a", [["イ", "ア"]]);
    const forward = pair("a", "b", [["ア", "イ"]]);
    const x: ChunkMatch = { candidate: reverse, judgment: { ...judgment(reverse, confirmed),
      B: [{ aKey: "イ", bKey: "ア", kind: "B-flip", ...confirmed, aTruth: 0, bTruth: 1 }] } };
    const y: ChunkMatch = { candidate: forward, judgment: { ...judgment(forward, ambiguous),
      B: [{ aKey: "ア", bKey: "イ", kind: "B-flip", ...ambiguous, aTruth: 1, bTruth: 0 }] } };
    const [merged] = consolidateMatches([x, y]);
    expect(merged.candidate.inputHashes).toEqual(forward.inputHashes);
    expect(merged.judgment.A.status).toBe("confirmed");
    expect(merged.judgment.B).toEqual([expect.objectContaining({ aKey: "ア", bKey: "イ", aTruth: 1, bTruth: 0, status: "confirmed" })]);
    expect(consolidateMatches([x, y, match("a", "b", rejected, true)])[0].judgment.A.status).toBe("reject");
    expect(consolidateMatches([x, y])).toEqual(consolidateMatches([y, x]));
  });

  it("P1の既存組を保持し、既存台帳の訂正と新規を分けて冪等に合成する", () => {
    const base = pair("a", "b");
    const extra = pair("b", "c");
    const p1 = pair("c", "d");
    const original = [{ pairs: [base], judgments: [judgment(base)] }, { pairs: [extra], judgments: [judgment(extra)] },
      { pairs: [p1], judgments: [judgment(p1, confirmed)] }] as const;
    const matches = [match("b", "a", confirmed, true), match("b", "c", ambiguous, true), match("d", "a", confirmed)];
    const result = mergeChunkLedgers(original, matches);
    expect(result).toMatchObject({ newPairs: 1, correctedPairs: 2, reviewedPairs: 3 });
    expect(result.ledgers[0].pairs).toEqual([base]);
    expect(result.ledgers[2].pairs).toEqual([p1, expect.objectContaining({ a: "a", b: "d", sources: expect.arrayContaining([itemSearchSource]) })]);
    expect(result.ledgers[2].judgments[0]).toEqual(original[2].judgments[0]);
    const again = mergeChunkLedgers([result.ledgers[0], result.ledgers[1], result.ledgers[2]], matches);
    expect(again).toMatchObject({ newPairs: 0, correctedPairs: 0, ledgers: result.ledgers });
    expect(() => mergeChunkLedgers(original, [match("a", "b", confirmed)])).toThrow("訂正");
  });

  it("部分合成後に逆方向の判定が到着しても、全件の一括合成と一致する", () => {
    const empty = { pairs: [], judgments: [] };
    const first = match("d", "a", ambiguous);
    const late = match("a", "d", confirmed);
    const partial = mergeChunkLedgers([empty, empty, empty], [first]);
    const final = mergeChunkLedgers([partial.ledgers[0], partial.ledgers[1], partial.ledgers[2]], [first, late]);
    expect(final.ledgers).toEqual(mergeChunkLedgers([empty, empty, empty], [first, late]).ledgers);
  });

  it("実ファイルの未完了合成を拒否し、不正な訂正を除外して他の判定を合成する", async () => {
    const root = await mkdtemp(join(tmpdir(), "frequency-chunks-"));
    try {
      const { base, originalCandidates, untouched, baseJudge, paths, output } = await mergeFixture(root);
      const valid = [match("a", "b", confirmed, true), match("a", "d", confirmed)];
      const invalid = { ...match("a", "c", confirmed, true), judgment: { ...judgment(base[1], confirmed),
        B: [{ aKey: "ア", bKey: "ア", kind: "B-same", status: "誤って入力された記述文", reason: "同じ判断規則" }] } };
      await writeFile(output, json({ questionId: "a", matches: [valid[0], invalid, valid[1]] }));
      await expect(mergeExam(root, "fe")).rejects.toThrow("未完了");
      expect(await readFile(paths[0][1], "utf8")).toBe(baseJudge);
      expect(await mergeExam(root, "fe", true)).toMatchObject({ done: 1, newPairs: 1, correctedPairs: 1, bundle5Pairs: 2, rejected: 1 });
      expect(await readFile(paths[0][0], "utf8")).toBe(originalCandidates);
      expect((await readFile(paths[0][1], "utf8")).endsWith(untouched)).toBe(true);
      const rejectedPath = join(root, "rejected", "fe.jsonl");
      const rejectedInput = await readFile(rejectedPath, "utf8");
      expect(rejectedInput.trim().split("\n").map(line => JSON.parse(line))).toEqual([
        { chunkId: "C001", questionId: "a", error: expect.stringContaining("不正な塊判定"), match: invalid },
      ]);
      const files = paths.flat();
      const before = await Promise.all(files.map(path => readFile(path, "utf8")));
      expect(await mergeExam(root, "fe", true)).toMatchObject({ newPairs: 0, correctedPairs: 0, rejected: 1 });
      expect(await readFile(rejectedPath, "utf8")).toBe(rejectedInput);
      await writeFile(output, json({ questionId: "a", matches: valid }));
      expect(await mergeExam(root, "fe", true)).toMatchObject({ newPairs: 0, correctedPairs: 0, rejected: 0 });
      expect(await readFile(rejectedPath, "utf8")).toBe("");
      expect(await Promise.all(files.map(path => readFile(path, "utf8")))).toEqual(before);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it.each([false, true])("採点で存在しない原記述を持つ塊判定を除外する（訂正=%s）", async correction => {
    const root = await mkdtemp(join(tmpdir(), "frequency-chunks-"));
    try {
      const { untouched, paths, output } = await mergeFixture(root);
      const valid = [match("a", "b", confirmed, true), match("a", "d", confirmed)];
      // Query-first orientation tests that the rejected row retains the original review.
      const invalid = match("c", correction ? "a" : "d", confirmed, correction);
      invalid.judgment.B = [{ aKey: "存在しないキー", bKey: "ア", kind: "B-same", ...confirmed }];
      const reviews = jsonl(corpus.questions.map(q => ({ questionId: q.id, matches: q.id === "a" ? valid : q.id === "c" ? [invalid] : [] })));
      await writeFile(output, reviews);
      expect(await mergeExam(root, "fe")).toMatchObject({ done: 4, newPairs: 1, correctedPairs: 1, bundle5Pairs: 2, rejected: 1 });
      expect(await readFile(join(root, "rejected", "fe.jsonl"), "utf8")).toBe(json({ chunkId: "C001", questionId: "c",
        match: invalid, error: "存在しない原記述: c/存在しないキー" }));
      expect((await readFile(paths[0][1], "utf8")).endsWith(untouched)).toBe(true);
      expect((await readFile(paths[2][1], "utf8")).trim().split("\n").map(line => JSON.parse(line))).toContainEqual(valid[1].judgment);
      expect(await readFile(output, "utf8")).toBe(reviews);
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("訂正の正誤が後続の既存判定と競合すれば訂正前の行に戻す", async () => {
    const root = await mkdtemp(join(tmpdir(), "frequency-chunks-"));
    try {
      const { base, paths, output } = await mergeFixture(root);
      const existing = judgment(base[1]);
      existing.B = [{ aKey: "ア", bKey: "ア", kind: "B-same", ...confirmed, aTruth: 1, bTruth: 1 }];
      const original = jsonl([judgment(base[0]), existing]);
      await writeFile(paths[0][1], original);
      const invalid = match("a", "b", confirmed, true);
      invalid.judgment.B = [{ aKey: "ア", bKey: "ア", kind: "B-same", ...rejected, aTruth: 0 }];
      await writeFile(output, json({ questionId: "a", matches: [invalid, match("a", "d", confirmed)] }));
      expect(await mergeExam(root, "fe", true)).toMatchObject({ newPairs: 1, correctedPairs: 0, rejected: 1 });
      expect(await readFile(paths[0][1], "utf8")).toBe(original);
      expect(await readFile(join(root, "rejected", "fe.jsonl"), "utf8")).toBe(json({ chunkId: "C001", questionId: "a",
        match: invalid, error: '原記述の正誤が競合: ["a","ア"]' }));
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });

  it("既存台帳の原記述が不正なら合成を中止する", async () => {
    const root = await mkdtemp(join(tmpdir(), "frequency-chunks-"));
    try {
      const { base, paths, output } = await mergeFixture(root);
      const invalid = judgment(base[1]);
      invalid.B = [{ aKey: "存在しないキー", bKey: "ア", kind: "B-same", ...rejected }];
      const original = jsonl([judgment(base[0]), invalid]);
      await writeFile(paths[0][1], original);
      await writeFile(output, json({ questionId: "a", matches: [match("a", "d", confirmed)] }));
      await expect(mergeExam(root, "fe", true)).rejects.toThrow("存在しない原記述: a/存在しないキー");
      expect(await readFile(paths[0][1], "utf8")).toBe(original);
      await expect(readFile(join(root, "rejected", "fe.jsonl"), "utf8")).rejects.toMatchObject({ code: "ENOENT" });
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
