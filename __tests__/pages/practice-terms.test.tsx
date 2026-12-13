import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import About from "@/app/about/page";
import Faq from "@/app/faq/page";
import Why from "@/app/why-kakomon-ai/page";
import Terms from "@/app/terms/page";
import BillingTerms from "@/app/billing/terms/page";
import { FAQS } from "@/data/faq";
import { QUALIFICATION_CATALOG } from "@/lib/qualifications/catalog";

it.each([
  ["about", About], ["faq", Faq], ["why", Why], ["terms", Terms], ["billing/terms", BillingTerms],
] as const)("%s includes individual views and reviews in the same daily allowance", (_, Page) => {
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Page />), "text/html");
  doc.querySelectorAll("script").forEach(script => script.remove());
  expect(doc.body.textContent).toContain("個別問題の閲覧・連続演習・復習は、ログインなしでも全資格共通で1日10問まで無料です。");
  expect(doc.body.textContent).toContain("同じ日に同じ問題を再度取得しても、追加では数えません。無料枠は日本時間0時に更新します。");
  expect(doc.body.textContent).not.toMatch(/閲覧と復習は無料|個別問題の閲覧は無料/);
});

it("publishes the same billing answer in the FAQ and its structured data", () => {
  const entry = FAQS.find(item => item.question === "利用料金は？ 本当に無料ですか？")!;
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Faq />), "text/html");
  const data = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
  expect(data["@graph"][0].mainEntity).toContainEqual(expect.objectContaining({
    name: entry.question, acceptedAnswer: { "@type": "Answer", text: entry.answer },
  }));
  expect(doc.querySelector("#faq-billing")?.textContent).toContain(entry.answer);
});

it("qualification descriptions do not promise unlimited free practice", () => {
  for (const entry of QUALIFICATION_CATALOG) {
    expect(entry.reuseSummary, entry.slug).not.toMatch(/無料.{0,4}(?:回数制限な|無制限)/);
  }
});
