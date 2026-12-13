import { describe, expect, it } from "vitest";
import { AP_QUESTIONS_2025_AUTUMN_PM } from "@/data/questions/ap/by-year/2025-autumn-pm";
import esPaper from "@/data/questions/es/2025-autumn-pm1-official-qb1.json";
import smPaper from "@/data/questions/sm/sm-2025h-pm2-official.json";
import { inspectIpaWrittenCoverage } from "@/scripts/lib/ipa-written-coverage";
import type { Question } from "@/lib/questions/types";

const ap = AP_QUESTIONS_2025_AUTUMN_PM[0];
const es = esPaper[0] as Question;
const sm = smPaper[0] as Question;
const noImages = () => false;

describe("IPA written coverage audit", () => {
  it("compares answers and explanations to the problem, even when both omit a question", () => {
    const answer = String(ap.answer).split(/\n *設問３/)[0];
    const explanation = ap.explanation.split("\n\n**設問3**")[0];
    const row = inspectIpaWrittenCoverage({ ...ap, modelAnswer: answer, explanation }, noImages);
    const absent = ["設問3(1)", "設問3(2)", "設問3(3)"];
    expect(row.missingAnswer).toBe(true);
    expect(row.missingAnswerParts).toEqual(absent);
    expect(row.unmarked).toEqual(absent);
  });

  it("requires a separate explanation for each labelled part of an image-based question", () => {
    const explanation = [
      "**設問2**　(1) 原本に示された仕様に沿って計算する。(2) 図3の左への回避と停止に対応します。",
      "**設問3**　(1) 間欠的な通信断による通知の頻発を防ぎます。(3) 90Mバイト。",
    ].join("\n\n");
    const row = inspectIpaWrittenCoverage({ ...es, explanation }, () => true);
    expect(row.unmarked).toEqual(expect.arrayContaining(["設問2(1)", "設問3(3)"]));
    expect(row.unmarked).not.toContain("設問2(2)");
    expect(inspectIpaWrittenCoverage(es, () => true).unmarked).toEqual([]);
  });

  it("checks nested parts of a booklet question individually", () => {
    const satellite = esPaper[1] as Question;
    const before = inspectIpaWrittenCoverage(satellite, () => true);
    const explanation = satellite.explanation.replace(/\(b\) 低速回線[^\n]+/, "");
    const after = inspectIpaWrittenCoverage({ ...satellite, explanation }, () => true);
    expect(before.unmarked).toEqual([]);
    expect(after.unmarked).toEqual(["設問3(2)(b)"]);
  });

  it("does not treat a heading or a repeated official answer as a reason", () => {
    const explanation = "**設問1 カメラの制御**\n\n**設問2** 初期。";
    const row = inspectIpaWrittenCoverage({ ...ap, explanation }, noImages);
    expect(row.unmarked).toContain("設問1");
    const answer = "設問1 境界防御\n設問2 初期";
    expect(inspectIpaWrittenCoverage({ ...ap, modelAnswer: answer, explanation }, noImages).unmarked)
      .toContain("設問2");
  });

  it("reads grouped essay prompts from the question text", () => {
    const question = { ...sm, question: "設問ア：800字以内。設問イ・ウ：各700字以上1,400字以内。" };
    expect(inspectIpaWrittenCoverage(question, () => true).expected).toEqual(["設問ア", "設問イ", "設問ウ"]);
  });

  it("requires the official intent separately from an editorial essay outline", () => {
    expect(inspectIpaWrittenCoverage(sm, () => true).missingIntent).toBe(false);
    expect(inspectIpaWrittenCoverage(sm, noImages).missingIntent).toBe(true);
    const withoutImage = { ...sm, answerImageUrls: undefined };
    expect(inspectIpaWrittenCoverage(withoutImage, () => true).missingIntent).toBe(true);
  });

  it("requires an available answer image when the text only directs readers to an image", () => {
    const image = "/questions/db/answer-q1-p01.webp";
    const text = "公式解答例は画像で確認できます。";
    const reference: Question = {
      ...ap, id: "db-example", exam: "db", session: "pm1", question: "問1　設備管理について",
      answer: text, modelAnswer: text, answerImageUrls: [image],
    };
    expect(inspectIpaWrittenCoverage(reference, noImages)).toMatchObject({
      missingAnswer: true, missingImages: [image], layoutSource: "unknown", expected: [],
    });
    expect(inspectIpaWrittenCoverage(reference, (url) => url === image).missingAnswer).toBe(false);
    expect(inspectIpaWrittenCoverage({ ...reference, sourceAnswerUrl: ap.sourcePdfUrl }, () => true).missingAnswer).toBe(true);
  });
});
