// Run from mobile after the isolated Vite build. No HTTP server or API access.
import { chromium } from "@playwright/test";
import { mkdir, readFile } from "node:fs/promises";
import { resolve, join, sep } from "node:path";

const { devices, shots106 } = JSON.parse(await readFile("asc/capture.json", "utf8"));
const output = process.argv[2];
if (!output) throw new Error("Usage: node tests/ios106-shots/preview.mjs OUTPUT [chromium-path]");
await mkdir(output, { recursive: true });
const root = resolve("build/ios106-web");
const origin = "https://shots.invalid";
for (const { slug, width, height } of devices) {
  for (const scene of shots106) {
    const browser = await chromium.launch({ executablePath: process.argv[3] });
    try {
      const page = await browser.newPage({
        locale: "ja-JP", timezoneId: "Asia/Tokyo", colorScheme: "light",
        isMobile: true, hasTouch: true, deviceScaleFactor: 3,
        viewport: { width: width / 3, height: height / 3 },
      });
      page.on("pageerror", error => console.error(scene, error));
      page.on("console", message => { if (message.type() === "error") console.error(scene, message.text()); });
      await page.route("**/*", route => {
        const url = new URL(route.request().url());
        const path = resolve(root, "." + url.pathname);
        if (url.origin !== origin || !path.startsWith(root + sep) || url.pathname.startsWith("/api/")) return route.abort();
        return route.fulfill({ path });
      });
      await page.goto(origin + "/index.html");
      await page.evaluate(name => {
        const html = document.documentElement;
        html.style.setProperty("--native-safe-top", "62px");
        html.style.setProperty("--native-safe-bottom", "34px");
        html.dataset.scene = name;
      }, scene);
      await page.waitForSelector("html[data-ready],html[data-failed]", { timeout: 30000 });
      if (await page.getAttribute("html", "data-ready") !== scene) throw new Error("Scene failed: " + scene);
      const path = join(output, scene + "-" + slug + ".png");
      await page.screenshot({ path, animations: "disabled" });
      console.log(path);
    } finally {
      await browser.close();
    }
  }
}
