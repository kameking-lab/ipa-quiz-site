import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it } from "vitest";

function promoPlacement(path: string, component = "AppStorePromo") {
  const source = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const promos: ts.JsxSelfClosingElement[] = [];
  function visit(node: ts.Node) {
    if (ts.isJsxSelfClosingElement(node) && node.tagName.getText(source) === component) promos.push(node);
    ts.forEachChild(node, visit);
  }
  visit(source);
  expect(source.statements.some(node => ts.isImportDeclaration(node)
    && node.moduleSpecifier.getText(source) === `"@/components/app-store/${component}"`)).toBe(true);
  expect(promos).toHaveLength(1);
  const promo = promos[0];
  // Each surface uses its shared promo, with print suppression and no extra copy.
  // The footer may also opt out on the home page, where the body already shows the badge.
  const props = promo.attributes.properties.filter(p => !(ts.isJsxAttribute(p) && p.name.getText(source) === "hideOnHome"));
  expect(props).toHaveLength(1);
  const className = props[0];
  expect(ts.isJsxAttribute(className) && className.name.getText(source) === "className"
    && className.initializer?.getText(source).includes("print:hidden")).toBe(true);
  return { source, promo, parent: promo.parent };
}

describe("App Store badge placement", () => {
  it("keeps the footer badge outside the collapsible site navigation", () => {
    const { source, promo, parent } = promoPlacement("app/layout.tsx");
    expect(promo.attributes.properties.some(p => ts.isJsxAttribute(p) && p.name.getText(source) === "hideOnHome")).toBe(true);
    expect(ts.isJsxElement(parent) && parent.openingElement.tagName.getText(source)).toBe("div");
    const footer = parent.parent;
    expect(ts.isJsxElement(footer) && footer.openingElement.tagName.getText(source)).toBe("footer");
    expect(parent.getText(source).indexOf("</HomeFooterNavigation>")).toBeLessThan(parent.getText(source).indexOf("<AppStorePromo"));
  });

  it("places the device-aware home promo below the directory for first and return visits", () => {
    const { source, parent } = promoPlacement("app/page.tsx", "HomeAppPromo");
    expect(ts.isJsxElement(parent) && parent.openingElement.tagName.getText(source)).toBe("main");
    expect(parent.getText(source).indexOf("</HomePace>")).toBeLessThan(parent.getText(source).indexOf("<HomeAppPromo"));
  });

  it("places the question badge after the continuation and source", () => {
    const { source, parent } = promoPlacement("app/q/[exam]/[yearSeason]/[section]/[qnum]/page.tsx");
    expect(ts.isJsxFragment(parent)).toBe(true);
    const initializer = parent.parent;
    const declaration = ts.isParenthesizedExpression(initializer) ? initializer.parent : initializer;
    expect(ts.isVariableDeclaration(declaration) && declaration.name.getText(source)).toBe("explanationSupplement");
    const content = parent.getText(source);
    expect(content.indexOf('phase="after"')).toBeLessThan(content.indexOf("<AppStorePromo"));
    const card = readFileSync("components/quiz/QuestionAnswerCard.tsx", "utf8");
    expect(card).toMatch(/<ExplanationContinuation[^>]*\/>\s*\{supplement\}/);
  });

  it("keeps the settings badge visible next to the retained home-screen instructions", () => {
    const { source, promo, parent } = promoPlacement("app/settings/page.tsx");
    const previous = ts.isJsxElement(parent) ? parent.children.filter(node => ts.isJsxElement(node) && node.end <= promo.pos).at(-1) : undefined;
    expect(previous?.getText(source)).toContain('id="home-screen"');
    expect(previous?.getText(source)).toContain("<MobileInstallControl />");
  });
});
