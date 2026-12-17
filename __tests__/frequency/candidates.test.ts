import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { classifyCandidate, normalizeExact, prepareCandidate, truncateCenter } from "../../scripts/frequency/candidates";

const mc = {
  question: "抵抗の値はどれか。",
  choices: { ア: "2 Ω", イ: "−2Ω", ウ: "0Ω", エ: "4Ω" },
  answer: "ア",
  hasImage: false,
} as Question;

const score = (combinedScore: number, answerScore: number | null, choicesScore: number | null) => ({
  combinedScore, answerScore, choicesScore,
});

describe("frequency candidate rules", () => {
  it("normalizes width, spacing, commas and circles while preserving mathematical distinctions", () => {
    expect(normalizeExact("　Ａ＋Ｂ、 〇　")).toBe("A+B,○");
    expect(normalizeExact("１，５００")).toBe("1,500");
    expect(normalizeExact("x²≦−½")).not.toBe(normalizeExact("x2<+1/2"));
    expect(normalizeExact("正しくない")).not.toBe(normalizeExact("正しい"));
  });

  it("compares numeric answers by content and choice sets independent of order", () => {
    const left = prepareCandidate(mc);
    const right = prepareCandidate({ ...mc, choices: { ア: "−2Ω", イ: "２Ω", ウ: "0Ω", エ: "4Ω" }, answer: "イ" });
    const changed = prepareCandidate({ ...mc, answer: "イ" });
    expect(classifyCandidate("kikai-hozen", left, right, score(0.95, null, 1))).toBe("same");
    expect(classifyCandidate("kikai-hozen", left, changed, score(1, null, 1))).toBe("judge");
    expect(classifyCandidate("ap", left, right, score(0.99, null, 1))).toBe("judge");
    expect(classifyCandidate("ap", left, right, score(1, null, 0.9))).toBe("same");
  });

  it("routes high-scoring figure references to review, even with matching text and answer", () => {
    for (const question of ["次の表を参照。", "下図を参照。", "式を参照。 ![図](a.png)"]) {
      const q = prepareCandidate({ ...mc, question });
      expect(q.figure).toBe(true);
      expect(classifyCandidate("ap", q, q, score(1, 1, 1))).toBe("judge");
    }
    const choiceFigure = prepareCandidate({ ...mc, choices: { ...mc.choices, エ: "原図のエ" } });
    expect(choiceFigure.figure).toBe(true);
  });

  it("applies the lower threshold and rescue according to the question format", () => {
    const q = prepareCandidate(mc);
    expect(classifyCandidate("ap", q, q, score(0.60, null, null))).toBe("judge");
    expect(classifyCandidate("ap", q, q, score(0.2, 0.50, 0.02))).toBe("judge");
    expect(classifyCandidate("ap", q, q, score(0.2, 0.10, 0.12))).toBe("judge");
    expect(classifyCandidate("ap", q, q, score(0.599, 0.49, 0.11))).toBe("drop");
    const binary = { ...mc, choices: { ア: "正しい（〇）", イ: "誤り（×）" } };
    const yes = prepareCandidate(binary);
    const no = prepareCandidate({ ...binary, answer: "イ" });
    expect(yes.truth).toBe("○");
    expect(classifyCandidate("kikai-hozen3", yes, yes, score(0.95, 1, 1))).toBe("same");
    expect(classifyCandidate("kikai-hozen3", yes, no, score(0.95, 1, 1))).toBe("judge");
    expect(classifyCandidate("kikai-hozen3", yes, no, score(0.30, 0, 0))).toBe("judge");
    expect(classifyCandidate("kikai-hozen3", yes, no, score(0.299, 1, 1))).toBe("drop");
  });

  it("truncates the center by Unicode code points and preserves both ends", () => {
    expect(truncateCenter("　𠮷野家 abc 終わり　", 7)).toBe("𠮷野家…終わり");
    expect(truncateCenter("𠮷野家", 3)).toBe("𠮷野家");
  });
});
