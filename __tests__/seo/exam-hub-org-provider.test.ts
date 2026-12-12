import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import ExamTopPage from "@/app/[exam]/page";
import { SITE_BASE_URL } from "@/lib/seo/config";

it("does not declare course, product or offer schema in the shared exam hub route", () => {
  const page = readFileSync("app/[exam]/page.tsx", "utf8");
  expect(page).not.toMatch(/["']@type["']\s*:\s*["'](?:Course|Product|Offer)["']/);
});

it.each([
  { exam: "ap", name: "応用情報技術者（AP）", parent: "IPA", parentPath: "/ipa" },
  { exam: "takken", name: "宅地建物取引士", parent: "その他資格", parentPath: "/qualifications" },
])("marks up the $exam breadcrumb without presenting an exam archive as a free course", async ({ exam, name, parent, parentPath }) => {
  const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam }) }));
  const doc = new DOMParser().parseFromString(html, "text/html");
  const schemas: unknown[] = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'),
    script => JSON.parse(script.textContent ?? ""));

  expect(schemas).toContainEqual({
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL + "/" },
        { "@type": "ListItem", position: 2, name: parent, item: SITE_BASE_URL + parentPath },
        { "@type": "ListItem", position: 3, name, item: `${SITE_BASE_URL}/${exam}` },
      ],
    }],
  });
  expect(JSON.stringify(schemas)).not.toMatch(/"@type":"(Course|Product|Offer)"/);
});
