import { test, expect, type Page } from "./helpers/fixtures";
import { requiredQuestionScripts } from "./helpers/question-chunks";
import { LS_KEYS } from "../../lib/storage/keys";

async function waitForSaved(page: Page, path: string) {
  await expect.poll(() => page.evaluate(questionPath => new Promise<boolean>(resolve => {
    const channel = new MessageChannel();
    channel.port1.onmessage = ({data}) => {
      channel.port1.close();
      resolve(data.includes(questionPath));
    };
    navigator.serviceWorker.controller!.postMessage({ type: "CHECK_QUESTIONS", paths: [questionPath] }, [channel.port2]);
  }), path), {timeout: 30000}).toBe(true);
}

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
  await waitForSaved(page, path);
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
  await waitForSaved(page, path);
  await context.setOffline(true);
  await page.goto("/offline-test-unvisited");
  await expect(page.locator("h1", { hasText: "オフライン演習" })).toBeVisible();
  await expect(page.locator(`[aria-labelledby="offline-recent-heading"] a[href="${path}"]`)).toBeVisible();
});

test("grades two saved questions after optional chunks are evicted and hides an evicted figure", async ({ page, context }) => {
  const paths = ["/q/ap/2023-spring/am/q1", "/q/ap/2023-spring/am/q2"];
  await page.goto("/");
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  for (const path of paths) {
    await page.goto(path);
    await waitForSaved(page, path);
  }
  const figure = "/questions/ipa-archive/2023r05h_ap_am-q2.webp";
  await context.setOffline(true);
  // Drop JS absent from both documents (including idle-only chunks).
  const documents = await page.evaluate(paths =>
    Promise.all(paths.map(async path => (await caches.match(path))!.text())), paths);
  const requiredScripts = requiredQuestionScripts(documents);
  await page.evaluate(async scripts => {
    const required = new Set(scripts);
    for (const name of (await caches.keys()).filter(n => n.startsWith("ipa-quiz-static-"))) {
      const cache = await caches.open(name);
      for (const request of await cache.keys()) {
        const { pathname } = new URL(request.url);
        if (pathname.endsWith(".js") && !required.has(pathname)) await cache.delete(request);
      }
    }
  }, requiredScripts);
  for (const path of paths) await waitForSaved(page, path);
  const cold = await context.newPage();
  const failedScripts: string[] = [];
  function reportFailure(url: string, reason: string) {
    const { pathname } = new URL(url);
    if (!pathname.startsWith("/_next/static/") || !pathname.endsWith(".js")) return;
    const required = requiredScripts.includes(pathname);
    if (required) failedScripts.push(url);
    console.error(`[offline ${required ? "required" : "optional"}] ${url} ${reason}`);
  }
  cold.on("requestfailed", request => reportFailure(request.url(), request.failure()?.errorText ?? "failed"));
  cold.on("response", response => {
    if (response.status() >= 400) reportFailure(response.url(), String(response.status()));
  });
  cold.on("pageerror", error => console.error("[offline page]", error));
  await cold.goto(paths[0]);
  for (const [i,path] of paths.entries()) {
    await expect(cold).toHaveURL(new RegExp(path+"$"));
    await expect(cold.getByText("オフライン中", {exact:false}).first()).toBeVisible();
    // The worker can reveal the saved status before React binds the choices.
    await expect(cold.getByRole("radiogroup")).toHaveAttribute("data-shortcuts-ready", "true");
    expect(failedScripts).toEqual([]);
    if (i === 1) {
      const image = cold.locator(`img[src="${figure}"]`).first();
      await image.scrollIntoViewIfNeeded();
      await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await cold.getByRole("radio").first().click();
    await expect(cold.getByRole("group",{name:"採点結果"})).toBeVisible();
    await expect(cold.locator("#explanation")).toBeVisible();
    expect(failedScripts).toEqual([]);
    if (i === 0) await cold.locator(`a[href="${paths[1]}"]`).filter({hasText:"次の問題"}).first().click();
  }
  expect(await cold.evaluate(async figure => {
    for (const name of await caches.keys()) {
      if (name.startsWith("ipa-quiz-figures-") && await (await caches.open(name)).delete(figure)) return true;
    }
    return false;
  }, figure)).toBe(true);
  await cold.goto("/offline");
  await expect(cold.locator(`a[href="${paths[0]}"]`).first()).toBeVisible();
  await expect(cold.locator(`a[href="${paths[1]}"]`)).toHaveCount(0);
});
