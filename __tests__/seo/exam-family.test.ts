import { describe, expect, it } from "vitest";
import { examFamily, nearbyExamFamily } from "@/lib/seo/exam-family";
import { getAvailableExams } from "@/lib/seo/exam-meta";

describe("同じ系列の試験", () => {
  it("機械保全は作業をまたいで級順に並べる", () => {
    expect(examFamily("kikai-hozen3")).toEqual([
      "kikai-hozen-denki1", "kikai-hozen-setsubi1", "kikai-hozen1",
      "kikai-hozen", "kikai-hozen-denki3", "kikai-hozen3",
    ]);
    expect(examFamily("kikai-kensa2")).not.toContain("kikai-hozen");
  });

  it("技能検定は職種でまとめる", () => {
    expect(examFamily("sequence3")).toEqual(["sequence1", "sequence2", "sequence3"]);
    expect(examFamily("kikai-seizu-cad1")).toEqual(expect.arrayContaining(["plant-haikan-seizu2", "kikai-seizu-tegaki1"]));
  });

  it("準級を同じ系列に含める", () => {
    expect(examFamily("eikenp2")).toContain("eiken2");
    expect(examFamily("kanri")).not.toContain("kanri-eiyoshi");
    expect(examFamily("suken")).toEqual(["suken-jun1", "suken-11", "suken"]);
  });

  it("公開中の試験だけを含み、表示を絞っても自分自身は1件だけ", () => {
    const exams = new Set(getAvailableExams());
    for (const code of exams) {
      const family = examFamily(code);
      expect(family.every(member => exams.has(member))).toBe(true);
      expect(family.filter(member => member === code)).toHaveLength(1);
      const nearby = nearbyExamFamily(code);
      expect(nearby).toContain(code);
      expect(nearby.length).toBeLessThanOrEqual(12);
    }
  });
});
