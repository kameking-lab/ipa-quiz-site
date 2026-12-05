import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { BlogMarkdown } from "@/components/blog/BlogMarkdown";

it("記事の見出しとリンク文言だけに読み替えを適用する", () => {
  render(<BlogMarkdown>{"## 真偽法と四肢択一\n\n[真偽法を解く](/quiz?topic=真偽法)"}</BlogMarkdown>);
  expect(screen.getByRole("heading", { name: "○×問題と4択" })).toBeVisible();
  const href = screen.getByRole("link", { name: "○×問題を解く" }).getAttribute("href");
  expect(decodeURIComponent(href ?? "")).toBe("/quiz?topic=真偽法");
});
