import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";

import {
  QuestionListWithFilter,
  type SessionGroup,
} from "@/app/[exam]/[yearSeason]/QuestionListWithFilter";
import { LS_KEYS } from "@/lib/storage/keys";

function makeGroups(): SessionGroup[] {
  return [
    {
      session: "am",
      items: [
        {
          id: "ap-2024a-am-q1",
          qNumber: 1,
          category: "テクノロジ系",
          isCalculation: false,
          isPlaceholder: false,
          questionPreview: "問1の問題文プレビュー。",
          href: "/q/ap/2024-spring/am/q1",
        },
        {
          id: "ap-2024a-am-q2",
          qNumber: 2,
          category: "マネジメント系",
          isCalculation: false,
          isPlaceholder: false,
          questionPreview: "問2の問題文プレビュー。",
          href: "/q/ap/2024-spring/am/q2",
        },
      ],
    },
  ];
}

beforeEach(() => {
  cleanup();
  window.localStorage.clear();
  // 解答済み件数と誤答の復習リンクを表示する。
  window.localStorage.setItem(
    LS_KEYS.history,
    JSON.stringify({ entries: [{ id: "ap-2024a-am-q1", correct: false }] }),
  );
});

describe("年度一覧の解説リンク", () => {
  it("基本情報の同じ問番号を科目で区別し、解く、解説の順で各行のリンクを並べる", () => {
    const item = makeGroups()[0].items[1];
    const groups: SessionGroup[] = [
      {
        session: "kamoku-a",
        items: [{
          ...item,
          id: "fe-2025cbt-kamoku-a-q2",
          href: "/quiz?mode=year&exam=fe&year=2025&season=cbt&session=kamoku-a&question=fe-2025cbt-kamoku-a-q2&order=1&returnTo=%2Ffe%2F2025-cbt",
          explanationHref: "/q/fe/2025-cbt/kamoku-a/q2",
        }],
      },
      {
        session: "kamoku-b",
        items: [{
          ...item,
          id: "fe-2025cbt-kamoku-b-q2",
          href: "/quiz?mode=year&exam=fe&year=2025&season=cbt&session=kamoku-b&question=fe-2025cbt-kamoku-b-q2&order=1&returnTo=%2Ffe%2F2025-cbt",
          explanationHref: "/q/fe/2025-cbt/kamoku-b/q2",
        }],
      },
    ];
    const { container, rerender } = render(<QuestionListWithFilter exam="fe" groups={groups} />);

    expect(container.querySelector("a a")).toBeNull();
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(4);
    for (const [index, subject] of ["科目A", "科目B"].entries()) {
      const [solve, explanation] = links.slice(index * 2, index * 2 + 2);
      const question = groups[index].items[0];
      expect(solve).toHaveAccessibleName("問2を解く");
      expect(solve).toHaveAttribute("aria-description", subject);
      expect(solve).toHaveAttribute("href", question.href);
      expect(explanation).toHaveAccessibleName(`${subject} 問2の解説を見る`);
      expect(explanation).toHaveTextContent(/^解説$/);
      expect(explanation).toHaveAttribute("href", question.explanationHref);
      expect(solve.tabIndex).toBe(0);
      expect(explanation.tabIndex).toBe(0);
    }

    // 科目Bだけに絞り込まれても科目Aのリンクを残さない。
    rerender(<QuestionListWithFilter exam="fe" groups={[{ ...groups[0], items: [] }, groups[1]]} />);
    expect(screen.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual([
      groups[1].items[0].href, groups[1].items[0].explanationHref,
    ]);
  });

  it("同一区分で公式番号が重なるときは科目を補い、絞り込み後は重複を判定し直す", () => {
    const item = { ...makeGroups()[0].items[0], questionLabel: "1（ア）" };
    const items = [
      { ...item, id: "q1", category: "電気通信技術の基礎", explanationHref: "/q/dekyo-charge-2/2026-first/gakka/q1" },
      { ...item, id: "q23", qNumber: 23, category: "端末設備の接続のための技術及び理論", explanationHref: "/q/dekyo-charge-2/2026-first/gakka/q23" },
    ];
    const group = { session: "gakka", label: "学科", items };
    const { rerender } = render(<QuestionListWithFilter exam="dekyo-charge-2" groups={[group]} />);

    for (const [index, row] of screen.getAllByRole("listitem").entries()) {
      const { category, explanationHref } = items[index];
      const name = `学科 ${category} 1（ア）`;
      expect(within(row).getByRole("link", { name: "1（ア）を解く" })).toHaveAttribute("aria-description", name);
      expect(within(row).getByRole("link", { name: `${name}の解説を見る` })).toHaveAttribute("href", explanationHref);
    }

    rerender(<QuestionListWithFilter exam="dekyo-charge-2" groups={[{ ...group, items: [items[1]] }]} />);
    expect(screen.getByRole("link", { name: "学科 1（ア）の解説を見る" })).toHaveAttribute("href", items[1].explanationHref);
  });

  it("同一科目で公式番号も同じ場合は通し番号で区別し、科目名を二重に読まない", () => {
    const item = { ...makeGroups()[0].items[0], category: "無線工学A", questionLabel: "A-1" };
    const items = [
      { ...item, id: "q1", explanationHref: "/q/riku-tech1/2022-july/kogaku-a/q1" },
      { ...item, id: "q101", qNumber: 101, explanationHref: "/q/riku-tech1/2022-july/kogaku-a/q101" },
    ];
    render(<QuestionListWithFilter exam="riku-tech1" groups={[{ session: "kogaku-a", label: "無線工学A", items }]} />);

    for (const { qNumber, explanationHref } of items) {
      const name = `無線工学A A-1（問${qNumber}）`;
      const link = screen.getByRole("link", { name: `${name}の解説を見る` });
      expect(link).toHaveAttribute("href", explanationHref);
      expect(link.previousElementSibling).toHaveAccessibleName("A-1を解く");
      expect(link.previousElementSibling).toHaveAttribute("aria-description", name);
    }
  });

  it("解説先がない行と解説準備中の行には解くリンクと履歴表示を残す", () => {
    const [first, second] = makeGroups()[0].items;
    const pending = { ...second, isPlaceholder: true, explanationHref: second.href };
    render(<QuestionListWithFilter exam="ap" groups={[{ session: "am", items: [first, pending] }]} />);
    const [answered, placeholder] = screen.getAllByRole("listitem");
    expect(within(answered).getByRole("link")).toHaveAccessibleName("問1を解く");
    expect(within(answered).getByText("不正解")).toBeVisible();
    expect(within(placeholder).getByRole("link")).toHaveAccessibleName("問2を解く");
    expect(within(placeholder).getByText("解説準備中")).toBeVisible();
  });

  it("長い区分名と公式の枝番を読み上げ、ラベルがない枝問も解説先から区別する", () => {
    const label = "電力・発電所および変電所の設計と運用";
    const questionLabel = "第2部 選択問題 問15(a)";
    const item = { ...makeGroups()[0].items[0], qNumber: 15 };
    const a = "/q/denken3/2018-annual/denryoku/q15a";
    const b = "/q/denken3/2018-annual/denryoku/q15b";
    render(<QuestionListWithFilter exam="denken3" groups={[{
      session: "denryoku", label,
      items: [
        { ...item, id: "q15a", href: a, explanationHref: a, questionLabel },
        { ...item, id: "q15b", href: b, explanationHref: b },
      ],
    }]} />);
    expect(screen.getByRole("link", { name: `${questionLabel}を解く` })).toHaveAttribute("href", a);
    expect(screen.getByRole("link", { name: `${label} ${questionLabel}の解説を見る` })).toHaveAttribute("href", a);
    expect(screen.getByRole("link", { name: "問15を解く" })).toHaveAttribute("aria-description", `${label} 問15(b)`);
    expect(screen.getByRole("link", { name: `${label} 問15(b)の解説を見る` })).toHaveAttribute("href", b);
  });
});

describe("年度一覧の解答状況", () => {
  it("全問を表示し、誤答履歴は同じ資格の復習へつなぐ", () => {
    render(<QuestionListWithFilter groups={makeGroups()} exam="ap" />);
    expect(screen.getByRole("link", { name: "問1を解く" })).toBeVisible();
    expect(screen.getByRole("link", { name: "問2を解く" })).toBeVisible();
    expect(screen.getByRole("link", { name: "間違えた問題を復習" }))
      .toHaveAttribute("href", "/quiz?exam=ap&mode=review&reviewKind=wrong");
    expect(screen.queryByRole("button", { name: "未解答のみ" })).toBeNull();
  });

  it("出題区分のアンカーと解答済み表示を残す", () => {
    localStorage.setItem(LS_KEYS.history, JSON.stringify({ entries: [{ id: "ap-2024a-am-q1", correct: true }] }));
    render(<QuestionListWithFilter showSectionNavigation exam="ap" groups={[{ ...makeGroups()[0]!, id: "required" }]} />);
    expect(screen.getByRole("navigation", { name: "出題区分へ移動" }).querySelector("a")).toHaveAttribute("href", "#required");
    expect(screen.getByText("正解")).toBeVisible();
    expect(screen.queryByRole("link", { name: "間違えた問題を復習" })).toBeNull();
  });
});
