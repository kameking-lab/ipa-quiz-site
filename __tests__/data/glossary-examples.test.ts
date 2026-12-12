import { expect, it } from "vitest";

import { GLOSSARY } from "@/data/glossary";
import { questionPagePath } from "@/lib/seo/question-url";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";

it("用語名は全半角・空白・英字の大小を揃えても重複しない", () => {
  const names = GLOSSARY.map(({ term }) =>
    term.normalize("NFKC").replace(/\s+/g, "").toLowerCase(),
  );
  expect(new Set(names).size).toBe(names.length);
});

it("追加語の出題例は資格ごとに一つで、用語を含む公開問題の正規URLを指す", () => {
  const published = new Map(
    getSitemapQuestions().map((q) => [questionPagePath(q), q] as const),
  );
  const counts = new Map<string, number>();
  for (const { term, detail, examples } of GLOSSARY) {
    if (!examples) continue;
    expect(detail, term).toMatch(/^(?:[^。]+。){2,4}$/);
    expect(examples.length, term).toBeGreaterThan(0);
    expect(new Set(examples.map((x) => x.exam)).size, term).toBe(examples.length);
    for (const { exam, href } of examples) {
      const q = published.get(href);
      if (!q) throw new Error(`${term} の公開問題がありません ${href}`);
      expect(q.exam, href).toBe(exam);
      const fields = [q.question, ...Object.values(q.choices ?? {}), q.explanation];
      expect(fields.join("\n").normalize("NFKC"), href).toContain(term.normalize("NFKC"));
      counts.set(exam, (counts.get(exam) ?? 0) + 1);
    }
  }
  for (const exam of [
    "ip", "fe", "sg", "ap", "takken", "fp2", "fp3", "sharoushi",
    "eisei1", "eisei2", "denken3", "kikenbutsu-otsu4",
  ]) {
    expect(counts.get(exam), exam).toBe(50);
  }
});
