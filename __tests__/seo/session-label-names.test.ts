import { describe, expect, it } from "vitest";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { sessionLabel } from "@/lib/seo/question-jsonld";

describe("科目名の表示", () => {
  it("題名・見出しに内部の科目コードを出さない", () => {
    const raw = Object.values(EXAM_CONFIGS).flatMap(config => config.sessions
      .map(item => [config.code, item.session, sessionLabel(item.session, config.code)] as const)
      .filter(([, session, label]) => label === session || /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(label)));
    expect(raw).toEqual([]);
  });
  it("医師国家試験は問題の記号で表示する", () => {
    expect(sessionLabel("mondai-f", "ishi")).toBe("問題F");
  });
});
