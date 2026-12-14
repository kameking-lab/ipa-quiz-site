import { test, expect, type BrowserContext, type Page } from "./helpers/fixtures";
import { requiredQuestionScripts } from "./helpers/question-chunks";
import { LS_KEYS } from "../../lib/storage/keys";

async function goOffline(context: BrowserContext) {
  // Chromium routes the worker's outbound fetches at context level. Leave
  // respondWith/cache hits intact and also block the manifest recovery probe.
  await context.route("**/*", route => route.abort("internetdisconnected"));
  await context.setOffline(true);
}

test.afterEach(async ({ page, context }, testInfo) => {
  if (testInfo.status === testInfo.expectedStatus) return;
  const cold = context.pages().find(tab => tab !== page);
  if (!cold) return;
  const state = await cold.evaluate(() => {
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    return {
      url: location.href,
      onLine: navigator.onLine,
      offlineDocument: document.documentElement.hasAttribute("data-offline-document"),
      controlled: !!navigator.serviceWorker?.controller,
      workerStart: navigation?.workerStart,
      viaServiceWorker: navigation ? navigation.workerStart > 0 : null,
      shortcutsReady: document.querySelector('[role="radiogroup"]')?.getAttribute("data-shortcuts-ready"),
    };
  }).catch(error => ({ url: cold.url(), error: String(error) }));
  console.error("[offline cold]", JSON.stringify(state));
});

async function waitForSaved(page: Page, path: string) {
  await expect.poll(() => page.evaluate(questionPath => new Promise<boolean>((resolve, reject) => {
    const worker = navigator.serviceWorker.controller;
    if (!worker) throw new Error(`No controlling service worker for ${questionPath}`);
    const channel = new MessageChannel();
    // An older worker may ignore CHECK_QUESTIONS entirely. Distinguish that
    // from a valid [] reply while SAVE_QUESTION is still in progress.
    const timer = setTimeout(() => {
      channel.port1.close();
      reject(new Error(`No CHECK_QUESTIONS reply from ${worker.scriptURL} for ${questionPath}`));
    }, 10_000);
    channel.port1.onmessage = ({data}) => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(data.includes(questionPath));
    };
    worker.postMessage({ type: "CHECK_QUESTIONS", paths: [questionPath] }, [channel.port2]);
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
  await goOffline(context);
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
  await goOffline(context);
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
  await goOffline(context);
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
  const navigations = new Map<string, { fromServiceWorker: boolean; savedQuestion?: string }>();
  function reportFailure(url: string, reason: string) {
    const { pathname } = new URL(url);
    if (!pathname.startsWith("/_next/static/") || !pathname.endsWith(".js")) return;
    const required = requiredScripts.includes(pathname);
    if (required) failedScripts.push(url);
    console.error(`[offline ${required ? "required" : "optional"}] ${url} ${reason}`);
  }
  cold.on("requestfailed", request => reportFailure(request.url(), request.failure()?.errorText ?? "failed"));
  cold.on("response", response => {
    if (response.request().isNavigationRequest() && response.frame() === cold.mainFrame()) {
      navigations.set(new URL(response.url()).pathname, {
        fromServiceWorker: response.fromServiceWorker(),
        savedQuestion: response.headers()["x-offline-question"],
      });
    }
    if (response.status() >= 400) reportFailure(response.url(), String(response.status()));
  });
  cold.on("pageerror", error => console.error("[offline page]", error));
  await cold.goto(paths[0]);
  for (const [i,path] of paths.entries()) {
    await expect(cold).toHaveURL(new RegExp(path+"$"));
    // A network response forwarded by the worker would also be fromServiceWorker.
    expect(navigations.get(path)).toEqual({ fromServiceWorker: true, savedQuestion: path });
    // The worker can reveal the saved status before React binds the choices.
    await expect(cold.getByRole("radiogroup")).toHaveAttribute("data-shortcuts-ready", "true");
    await expect(cold.locator("html")).toHaveAttribute("data-offline-document", "");
    await expect(cold.getByText("オフライン中", {exact:false}).first()).toBeVisible();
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
