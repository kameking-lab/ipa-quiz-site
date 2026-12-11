import { describe, expect, it } from "vitest";
import { isBoilerplate } from "@/scripts/audit-sg-sc-nw-choice-explanations";

describe("SG/SC/NW choice explanation audit", () => {
  it.each([
    "設問の条件を満たさないため誤りです。",
    "問題文の要件に合わないので、不適切です。",
    "条件を満たすから正しいです。",
    "設問の条件を満たさないためです。誤りです。",
    "正答はアです。",
  ])("flags generic explanations: %s", (explanation) => {
    expect(isBoilerplate(explanation, "定義ファイルを8時に更新する")).toBe(true);
  });

  it.each([
    "設問の条件を満たさないため誤りです。定義ファイルの公開は9時で、8時の更新には間に合いません。",
    "条件を満たさないため、更新は受信時刻の後になります。",
    "定義ファイルの公開は9時なので、8時の更新には間に合いません。",
  ])("keeps an explanation with a specific reason: %s", (explanation) => {
    expect(isBoilerplate(explanation, "定義ファイルを8時に更新する")).toBe(false);
  });
});
