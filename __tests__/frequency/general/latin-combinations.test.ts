import { expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { prepareCorpus } from "../../../scripts/frequency/general/corpus";
import { scoreJudgments, type PairJudgment } from "../../../scripts/frequency/general/judgments";
import type { CandidatePair } from "../../../scripts/frequency/general/candidates";

it("本文と図に印刷された組合せの原記述キーを直接判定して採点できる", () => {
  const base: Question = {
    id: "a", exam: "ip", year: 2024, season: "cbt", session: "am", qNumber: 1,
    type: "multiple-choice", category: "セキュリティ", topicTags: [], difficulty: 3,
    question: "適切なものだけを全て挙げたものはどれか。\na: 認証が必要である。\nb 認証情報は公開してよい。",
    choices: { ア: "a", イ: "b", ウ: "a, b" }, answer: "ア", explanation: "aだけが適切。",
    hasImage: false, sourcePdfUrl: "https://example.test/2024.pdf", license: "IPA-public",
  };
  const corpus = prepareCorpus("ip", [base, { ...base, id: "b", year: 2025,
    question: "適切なものだけを全て挙げたものはどれか。", hasImage: true,
    imageUrls: ["/questions/ip/2025-cbt-am/q001.webp"] }]);
  const pair: CandidatePair = { a: "a", b: "b", inputHashes: [corpus.questions[0].hash, corpus.questions[1].hash],
    sources: ["本文類似"], statements: [] };
  const judgment: PairJudgment = { a: pair.a, b: pair.b, inputHashes: pair.inputHashes,
    aRule: "認証の要否", bRule: "認証の要否", figureEvidence: "図原本の原記述aを転記",
    A: { status: "confirmed", reason: "判断一致" }, C: { status: "reject", reason: "別の設問" },
    B: [{ aKey: "a", bKey: "a", aTruth: 1, bTruth: 1, bText: "認証が必要である。",
      kind: "B-same", status: "confirmed", reason: "原記述一致" }] };
  const result = scoreJudgments(corpus, [pair], [judgment], "test");
  expect(result.data.q.a.bKind).toBe("combination");
  expect(result.data.q.b.bKind).toBe("combination");
  expect(result.audit[0].confirmed.some(match => match.kind === "B-exact" && match.key === "a")).toBe(true);
  expect(() => scoreJudgments(corpus, [pair], [{ ...judgment, B: [{ ...judgment.B[0], bText: undefined }] }], "test"))
    .toThrow("存在しない原記述");

  const imageOnly = prepareCorpus("ip", [base, { ...base, id: "b", year: 2025,
    question: "2025年度 問1", choices: {}, hasImage: true,
    imageUrls: ["/questions/ip/2025-cbt-am/q001.webp"] }]);
  const imagePair: CandidatePair = { ...pair, inputHashes: [imageOnly.questions[0].hash, imageOnly.questions[1].hash] };
  const imageJudgment = { ...judgment, inputHashes: imagePair.inputHashes };
  expect(scoreJudgments(imageOnly, [imagePair], [imageJudgment], "test").data.q.b.bKind).toBe("combination");
});
