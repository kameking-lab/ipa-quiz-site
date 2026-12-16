import { describe, expect, it } from "vitest";
import type { Question } from "@/lib/questions/types";
import { makeFrequencyData, partitionGroups, validatedLabels } from "../../scripts/frequency/build-groups";
import type { FrequencyQuestion } from "../../scripts/frequency/corpus";

function row(id: string, year: number, round: string): FrequencyQuestion {
  return {
    question: { id } as Question,
    sitting: { id: `${year}/${round}`, year, kind: "sitting", label: round },
  };
}

describe("frequency grouping", () => {
  it("keeps a chain split until each pair in the group is confirmed", () => {
    const ids = ["a", "b", "c", "d"];
    expect(partitionGroups(ids, [["a", "b"], ["b", "c"], ["c", "d"]], true))
      .toEqual([["a", "b"], ["c", "d"]]);
    expect(partitionGroups(ids, [["a", "b"], ["b", "c"], ["a", "c"], ["c", "d"]], true))
      .toEqual([["a", "b", "c"], ["d"]]);
  });

  it("counts distinct rounds and recorded years with separate topic membership", () => {
    const rows = [
      row("a", 2019, "秋期"), row("b", 2021, "春期"), row("c", 2025, "春期"),
      row("d", 2025, "春期"), row("e", 2025, "秋期"), row("f", 2025, "秋期"),
    ];
    const { data } = makeFrequencyData(rows, [["b", "c"], ["b", "a"], ["a", "c"]], [["c", "e"], ["d", "e"]]);
    expect(data.q.a).toEqual({ g: data.q.c.g, n5: 2, d5: 2, nAll: 3, last: 2025, tg: null, tn5: 0 });
    expect(data.dAll).toBe(3);
    expect(data.g[data.q.a.g].map(i => data.s[i])).toEqual([[2019, "秋期"], [2021, "春期"], [2025, "春期"]]);
    expect(data.q.c).toMatchObject({ n5: 2, tg: data.q.e.tg, tn5: 2 });
    expect(data.q.d).toMatchObject({ n5: 1, tg: data.q.e.tg, tn5: 2 });
    expect(data.q.f).toMatchObject({ n5: 1, tg: null, tn5: 0 });
  });

  it("blocks a topic merge when the resulting group would contain an explicit different pair", () => {
    const ids = ["a", "b", "c"];
    expect(partitionGroups(ids, [["a", "b"], ["b", "c"]], false, [["a", "c"]]))
      .toEqual([["a", "b"], ["c"]]);
  });

  it("rejects missing, duplicate, unknown, unordered and invalid labels", () => {
    const pairs: [number, number, number][] = [[1, 1, 2], [2, 3, 4]];
    expect([...validatedLabels('[1,"same"]\n[2,"topic"]\n', pairs, "001")]).toEqual([[1, "same"], [2, "topic"]]);
    expect(() => validatedLabels('[1,"same"]', pairs, "001")).toThrow("欠落");
    expect(() => validatedLabels('[1,"same"]\n[1,"topic"]', pairs, "001")).toThrow("重複");
    expect(() => validatedLabels('[1,"same"]\n[3,"topic"]', pairs, "001")).toThrow("不正");
    expect(() => validatedLabels('[1,"same"]\n[2,"same?"]', pairs, "001")).toThrow("未定義");
    expect(() => validatedLabels('[2,"topic"]\n[1,"same"]', pairs, "001")).toThrow("入力順");
  });
});
