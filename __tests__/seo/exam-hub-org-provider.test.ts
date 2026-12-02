import { expect, it } from "vitest";
import { readFileSync } from "node:fs";

it("marks up the exam breadcrumb without presenting an exam archive as a free course", () => {
  const page = readFileSync("app/[exam]/page.tsx", "utf8");
  expect(page).toContain('"@type": "BreadcrumbList"');
  expect(page).not.toMatch(/"@type": "(Course|Product|Offer)"/);
});
