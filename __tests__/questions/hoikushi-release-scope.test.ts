import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { HOIKUSHI_QUESTIONS } from "@/data/questions/hoikushi";
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

describe("保育士の案内と公開年度の一致", () => {
  it("演習可能な公開問題は令和5年前期〜令和8年度後期の8回・1097問・9科目である", () => {
    const ready = HOIKUSHI_QUESTIONS.filter(isPracticeReadyQuestion);
    expect([...new Set(ready.map((q) => `${q.year}-${q.season}`))].sort()).toEqual(["2023-early", "2023-late", "2024-early", "2024-late", "2025-early", "2025-late", "2026-early", "2026-late"]);
    expect(ready).toHaveLength(1097);
    expect(new Set(ready.map((q) => q.session)).size).toBe(9);
  });
  it("公開紹介は収録範囲どおりで、転載許諾を先取りしない", () => {
    const entry = getQualificationByExamCode("hoikushi");
    expect(entry?.officialReuseTermsUrl).toBe("https://www.hoyokyo.or.jp/terms/");
    expect(entry?.reuseSummary).toContain("8回分・1097問");
    expect(entry?.reuseSummary).not.toMatch(/許諾|転載|利用条件|利用規約|無断使用|選択科目/u);
    const seo = readFileSync(path.join(process.cwd(), "lib/seo/exam-meta.ts"), "utf8");
    const description = seo.split("\n").find((value) => value.trimStart().startsWith("hoikushi:"));
    expect(description).toContain("令和5年前期〜令和8年度後期の8回分・1097問収録");
    const home = readFileSync(path.join(process.cwd(), "lib/home/home-directory.ts"), "utf8");
    const line = home.split("\n").find((value) => value.includes('code: "hoikushi"'));
    expect(line).toContain("令和5〜8年・8回分1,097問");
  });
});
