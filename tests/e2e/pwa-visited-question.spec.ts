import { test, expect } from "./helpers/fixtures";
import { LS_KEYS } from "../../lib/storage/keys";

test("a previously visited real question remains readable offline in standalone", async ({ page, context }) => {
  await context.addInitScript(() => {
    if (window !== window.top) return;
    Object.defineProperty(navigator, "standalone", { value: true });
  });
  await page.goto("/");
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  const path = "/q/ap/2023-spring/am/q1";
  await page.goto(path);
  const choices = page.getByRole("radiogroup");
  await expect(choices).toBeVisible();
  const onlineText = await choices.innerText();
  await expect.poll(() => page.evaluate(async questionPath => {
    const names = (await caches.keys()).filter(name => name.startsWith("ipa-quiz-content-"));
    for (const name of names) if (await (await caches.open(name)).match(questionPath)) return true;
    return false;
  }, path)).toBe(true);
  await page.goto("/");
  await context.setOffline(true);
  await page.goto(path);
  await expect(choices).toBeVisible();
  expect(await choices.innerText()).toBe(onlineText);
  await expect(page.locator("#explanation")).toHaveCount(1);
});

test("an offline fallback opened for the first time lists a newly visited question", async ({ page, context }) => {
  await page.goto("/");
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  const path = "/q/ap/2023-spring/am/q1";
  await page.goto(path);
  await expect.poll(() => page.evaluate(({ key, path }) => (JSON.parse(localStorage.getItem(key) ?? "[]") as { href: string }[])
    .some(row => row.href === path), { key: LS_KEYS.offlineQuestions, path })).toBe(true);
  await context.setOffline(true);
  await page.goto("/offline-test-unvisited");
  await expect(page.locator("h1", { hasText: "オフライン演習" })).toBeVisible();
  await expect(page.locator(`[aria-labelledby="offline-recent-heading"] a[href="${path}"]`)).toBeVisible();
});
