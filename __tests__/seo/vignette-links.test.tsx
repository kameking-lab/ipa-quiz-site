import { readdirSync, readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import ts from "typescript";
import { expect, it, vi } from "vitest";
import SiteLink, { SiteAnchor } from "@/components/navigation/SiteLink";
import { ReferralPracticeLink } from "@/components/analytics/ReferralPracticeLink";
import { MonthlyPlanLink } from "@/components/billing/MonthlyOffer";
import { vignetteAttribute } from "@/lib/ads/vignette-destination";

vi.mock("@/lib/analytics/referral", async importOriginal => ({
  ...await importOriginal<typeof import("@/lib/analytics/referral")>(),
  currentReferral: () => ({ first_visit: true, landing_path: window.location.pathname }),
  isTsuginoReferral: () => true,
}));

it("renders the opt-out on practice, purchase and sign-in anchors without affecting other links", () => {
  const protectedHrefs = [
    "/quiz?mode=random&exam=ip", "/quiz/stream?exam=ap", "/billing", "/billing/terms",
    "/auth/signin?callbackUrl=%2Faccount", "/q/ip/2026h/a/1", "/challenge", "/mock-exam",
    "/review", "/me/review/question", "/practice/weakness", "/e-learning/exams/paper?question=1",
    "/chusho-secondary/2026/1/1", "/essay/st/question", "/essays/st/2026h/pm1/1",
    "/denken2/secondary/2026/power/1", "/kisho/study/id", "/fp2/practical/edition/1",
    "/sharoushi/sentaku/edition/1", "/denko2/skill/id", "https://www.kakomon-ai.jp/quiz?mode=random",
  ];
  const otherHrefs = [
    "/", "/ap", "/ap/2026h", "/blog", "/quiz-guide", "/billing-guide", "/e-learning/exams",
    "/e-learning/exams/qualifications/slug", "/fp2/practical/edition", "/denko2/skill",
    "/search?next=/quiz", "#/quiz", "https://example.com/billing", "//example.com/quiz",
  ];
  const { getByText } = render(<>
    {protectedHrefs.map(href => <SiteLink key={href} href={href}>{href}</SiteLink>)}
    {otherHrefs.map(href => <SiteAnchor key={href} href={href}>{href}</SiteAnchor>)}
    <SiteLink href={{ pathname: "/auth/signin", query: { callbackUrl: "/account" } }}>ログイン</SiteLink>
    <ReferralPracticeLink href="/ip" referralHref="/quiz?mode=year&exam=ip" qualification="IP">紹介先</ReferralPracticeLink>
    <MonthlyPlanLink returnTo="/quiz?mode=random&exam=ip" label="購入" />
  </>);
  for (const href of protectedHrefs) expect(getByText(href)).toHaveAttribute("data-google-vignette", "false");
  for (const href of otherHrefs) expect(getByText(href)).not.toHaveAttribute("data-google-vignette");
  expect(getByText("ログイン")).toHaveAttribute("data-google-vignette", "false");
  expect(getByText("紹介先")).toHaveAttribute("href", "/quiz?mode=year&exam=ip");
  expect(getByText("紹介先")).toHaveAttribute("data-google-vignette", "false");
  expect(getByText("購入")).toHaveAttribute("data-google-vignette", "false");
});

function representativeHref(node: ts.Node | undefined): string | undefined {
  if (!node) return;
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isTemplateExpression(node)) return node.head.text + node.templateSpans.map(span => "item" + span.literal.text).join("");
  if (ts.isJsxExpression(node)) return representativeHref(node.expression);
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) return representativeHref(node.left);
}

it("requires the shared component for new Next links and literal protected anchor destinations", () => {
  const violations: string[] = [];
  for (const root of ["app", "components", "mobile/shared"]) {
    for (const name of readdirSync(root, { recursive: true })) {
      if (!name.endsWith(".tsx")) continue;
      const path = `${root}/${name.replaceAll("\\", "/")}`;
      if (path === "components/navigation/SiteLink.tsx") continue;
      const source = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest);
      const inspect = (node: ts.Node) => {
        const directLink = ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier) && node.moduleSpecifier.text === "next/link";
        const rawAnchor = (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText(source) === "a";
        const href = rawAnchor && node.attributes.properties.find(prop => ts.isJsxAttribute(prop) && prop.name.getText(source) === "href");
        if (directLink || (href && ts.isJsxAttribute(href) && vignetteAttribute(representativeHref(href.initializer)))) {
          violations.push(`${path}:${source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1}`);
        }
        ts.forEachChild(node, inspect);
      };
      inspect(source);
    }
  }
  expect(violations).toEqual([]);
});
