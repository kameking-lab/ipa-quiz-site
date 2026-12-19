import { describe, expect, it } from "vitest";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import config from "../../next.config";

type Header = { key: string; value: string };

/** Headers Next applies to a path: every matching rule in order, later keys win. */
async function headersFor(path: string): Promise<Map<string, string>> {
  const rules = await config.headers!();
  const result = new Map<string, string>();
  for (const rule of rules) {
    if (getPathMatch(rule.source)(path) === false) continue;
    for (const header of rule.headers as Header[]) result.set(header.key, header.value);
  }
  return result;
}

const frameAncestors = (csp = "") => csp.split(";").map(part => part.trim()).find(part => part.startsWith("frame-ancestors"));

describe("framing", () => {
  it.each(["/", "/q/kikai-hozen/2023-annual/gakka/q3", "/kikai-hozen", "/blog/example"])(
    "lets only the AdSense settings preview frame the public page %s", async path => {
      const headers = await headersFor(path);
      expect(headers.has("X-Frame-Options")).toBe(false);
      expect(frameAncestors(headers.get("Content-Security-Policy"))).toBe("frame-ancestors 'self' https://adsense.google.com https://www.google.com");
    });

  it.each(["/billing", "/billing/start", "/auth/signin", "/account", "/api/billing/question", "/quiz", "/admin/api-usage", "/me"])(
    "never lets anyone frame %s", async path => {
      const headers = await headersFor(path);
      expect(headers.get("X-Frame-Options")).toBe("DENY");
      expect(frameAncestors(headers.get("Content-Security-Policy"))).toBe("frame-ancestors 'none'");
    });

  it("keeps the rest of the content security policy the same on both", async () => {
    const strip = (csp = "") => csp.split(";").map(part => part.trim()).filter(part => !part.startsWith("frame-ancestors")).join("; ");
    expect(strip((await headersFor("/billing")).get("Content-Security-Policy"))).toBe(strip((await headersFor("/q/a/b/c/q1")).get("Content-Security-Policy")));
  });
});
