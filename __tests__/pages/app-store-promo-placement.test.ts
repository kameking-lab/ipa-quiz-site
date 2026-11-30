import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it } from "vitest";

function promoPlacement(path: string) {
  const source = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const promos: ts.JsxSelfClosingElement[] = [];
  function visit(node: ts.Node) {
    if (ts.isJsxSelfClosingElement(node) && node.tagName.getText(source) === "AppStorePromo") promos.push(node);
    ts.forEachChild(node, visit);
  }
  visit(source);
  expect(source.statements.some(node => ts.isImportDeclaration(node)
    && node.moduleSpecifier.getText(source) === '"@/components/app-store/AppStorePromo"')).toBe(true);
  expect(promos).toHaveLength(1);
  const promo = promos[0];
  // Each surface adds only the shared badge, with print suppression and no copy.
  expect(promo.attributes.properties).toHaveLength(1);
  const className = promo.attributes.properties[0];
  expect(ts.isJsxAttribute(className) && className.name.getText(source) === "className"
    && className.initializer?.getText(source).includes("print:hidden")).toBe(true);
  return { source, promo, parent: promo.parent };
}

describe("App Store badge placement", () => {
  it("keeps the footer badge outside the collapsible site navigation", () => {
    const { source, parent } = promoPlacement("app/layout.tsx");
    expect(ts.isJsxElement(parent) && parent.openingElement.tagName.getText(source)).toBe("div");
    const footer = parent.parent;
    expect(ts.isJsxElement(footer) && footer.openingElement.tagName.getText(source)).toBe("footer");
    expect(parent.getText(source).indexOf("</HomeFooterNavigation>")).toBeLessThan(parent.getText(source).indexOf("<AppStorePromo"));
  });

  it("shows the home badge below the qualification directory for first and return visits", () => {
    const { source, parent } = promoPlacement("app/page.tsx");
    expect(ts.isJsxElement(parent) && parent.openingElement.tagName.getText(source)).toBe("main");
    expect(parent.getText(source).indexOf("</HomePace>")).toBeLessThan(parent.getText(source).indexOf("<AppStorePromo"));
  });

  it("places the question badge at the end of the explanation, after the source", () => {
    const { source, parent } = promoPlacement("app/q/[exam]/[yearSeason]/[section]/[qnum]/page.tsx");
    expect(ts.isJsxElement(parent) && parent.openingElement.getText(source)).toContain('id="explanation"');
    const content = parent.getText(source);
    expect(content.indexOf('phase="after"')).toBeLessThan(content.indexOf("<AppStorePromo"));
  });

  it("keeps the settings badge visible next to the retained home-screen instructions", () => {
    const { source, promo, parent } = promoPlacement("app/settings/page.tsx");
    const previous = ts.isJsxElement(parent) ? parent.children.filter(node => ts.isJsxElement(node) && node.end <= promo.pos).at(-1) : undefined;
    expect(previous?.getText(source)).toContain('id="home-screen"');
    expect(previous?.getText(source)).toContain("<MobileInstallControl />");
  });
});
