import { spawn } from "node:child_process";
import { once } from "node:events";
import { writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { chromium, devices } from "@playwright/test";

const origin = "http://127.0.0.1:4317";
const cases = {
  random: "/quiz?mode=random&exam=ap&limit=3",
  annual: "/quiz?mode=year&exam=ap&year=2023&season=spring&session=am&order=1",
  calculation: "/quiz?mode=topic&exam=ip&session=am&calc=1",
};
const noExternal = url => url.origin !== origin;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "4317"], {
  stdio: ["ignore", "inherit", "inherit"],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
});
const stopped = once(server, "exit");

try {
  for (let attempt = 0; ; attempt++) {
    if (await fetch(origin + "/api/health").then(r => r.ok, () => false)) break;
    if (attempt >= 100 || server.exitCode !== null) throw new Error("The benchmark server did not start");
    await delay(100);
  }
  const browser = await chromium.launch();
  try {
    const results = {};
    for (const [name, path] of Object.entries(cases)) {
      const samples = [];
      for (let i = 0; i < 8; i++) {
        const context = await browser.newContext({ ...devices["Pixel 7"], serviceWorkers: "block" });
        try {
          await context.route(noExternal, route => route.abort());
          await context.addInitScript(() => {
            localStorage.setItem("ipa-quiz:onboarded:v1", "1");
            Math.random = () => 0.42;
            let skeleton = false;
            function sample() {
              skeleton ||= !!document.querySelector('[data-testid="question-skeleton"]');
              const choice = document.querySelector('[role="radio"]:not([disabled]):not([aria-disabled="true"])');
              if (!choice?.getBoundingClientRect().width) return requestAnimationFrame(sample);
              window.quizTiming = { firstQuestionMs: Math.round(performance.now()), skeleton };
            }
            requestAnimationFrame(sample);
          });
          const page = await context.newPage();
          const cdp = await context.newCDPSession(page);
          await cdp.send("Network.enable");
          await cdp.send("Network.emulateNetworkConditions", {
            offline: false, latency: 40, downloadThroughput: 1_000_000, uploadThroughput: 500_000,
          });
          await page.goto(origin + path, { waitUntil: "commit" });
          await page.waitForFunction(() => window.quizTiming);
          const sample = await page.evaluate(() => ({
            ...window.quizTiming,
            ttfbMs: Math.round(performance.getEntriesByType("navigation")[0].responseStart),
            resources: performance.getEntriesByType("resource").filter(item => {
              const path = new URL(item.name).pathname;
              return path.startsWith("/assets/quiz/pools/") || path === "/api/questions/next" || path === "/api/billing/question";
            }).map(item => ({
              path: new URL(item.name).pathname,
              startMs: Math.round(item.startTime),
              endMs: Math.round(item.responseEnd),
              encodedBytes: item.encodedBodySize,
            })),
          }));
          if (i > 0) samples.push(sample);
        } finally {
          await context.close();
        }
      }
      results[name] = samples;
    }
    await writeFile(process.argv[2], JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results));
  } finally {
    await browser.close();
  }
} finally {
  server.kill();
  await stopped;
}
