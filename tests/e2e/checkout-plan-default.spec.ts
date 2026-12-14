import { encode } from "next-auth/jwt";
import { expect, test } from "./helpers/fixtures";

const base = new URL(process.env.E2E_BASE_URL ?? "http://127.0.0.1:3000");
const userId = process.env.E2E_PAYWALL_ACCOUNT_ID;
const secret = process.env.E2E_PAYWALL_AUTH_SECRET;

// Run with an isolated loopback checkout server (Google configured, exam signups open).
// Supply the server's test-only AUTH_SECRET and an existing fixture user without a contract.
test.skip(base.protocol !== "http:" || !["127.0.0.1", "localhost"].includes(base.hostname) || !userId || !secret,
  "requires a local checkout fixture with E2E_PAYWALL_ACCOUNT_ID and E2E_PAYWALL_AUTH_SECRET");
test.use({ serviceWorkers: "block" });

for (const fromLimit of [true, false]) {
  test(`renders the real plan selection after sign-in (fromLimit=${fromLimit})`, async ({ page, context }) => {
    await page.route(/^https:\/\//, route => route.abort());
    await page.route("**/api/mock-exam/ip?**", route => route.fulfill({ status: 429, json: { error: "daily_limit" } }));
    await page.route("**/api/billing/exam-signups", route => route.fulfill({ json: { open: true } }));
    await page.route("**/api/exam-schedule/ip", route => route.fulfill({ json: { sessions: [] } }));
    await page.route("**/api/auth/signin/google", async route => {
      // Simulate the provider's successful callback using the destination the sign-in button submitted.
      const callback = new URLSearchParams(route.request().postData() ?? "").get("callbackUrl");
      expect(callback).toBeTruthy();
      const destination = new URL(callback!, base);
      expect(destination.origin).toBe(base.origin);
      const salt = "authjs.session-token";
      const value = await encode({ salt, secret: secret!, token: { sub: userId, id: userId }, maxAge: 600 });
      await context.addCookies([{ name: salt, value, url: base.origin, httpOnly: true, sameSite: "Lax" }]);
      await route.fulfill({ json: { url: destination.href } });
    });

    if (fromLimit) {
      await page.goto("/mock-exam?exam=ip&count=10");
      await page.getByRole("button", { name: "模試を開始する" }).click();
      await page.getByRole("link", { name: /試験後に自動終了するプランを見る/ }).click();
    } else {
      await page.goto("/billing/start");
    }
    await expect(page).toHaveURL(/\/auth\/signin\?/);
    await page.getByRole("button", { name: /Google でログイン/ }).click();
    await expect(page.getByRole("heading", { name: "使う期間を選ぶ" })).toBeVisible();
    expect(new URL(page.url()).searchParams.get("from")).toBe(fromLimit ? "limit" : null);
    const monthly = page.getByRole("radio", { name: "自動更新（いつでも解約できる）" });
    const exam = page.getByRole("radio", { name: "期間で自動終了" });
    await expect(exam).toBeEnabled();
    await expect(monthly).not.toBeChecked();
    if (fromLimit) {
      expect(new URL(page.url()).searchParams.get("intent")).toBe("exam");
      await expect(exam).toBeChecked();
      await expect(page.getByLabel("受験日")).toBeVisible();
      await expect(page.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
    } else {
      await expect(exam).toBeChecked();
      await expect(page.getByLabel("受験日")).toBeVisible();
      await expect(page.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
    }
  });
}
