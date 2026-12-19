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
      const bundledHome = scene === "04-free" || scene === "07-catalog";
      if (bundledHome) {
        // Plain Chromium skips the native login observer. Exercise the iOS
        // startup path with web storage and an unavailable Keychain instead.
        await page.addInitScript(() => {
          window.__ascCaptureLocal = true;
          window.CapacitorCustomPlatform = { name: "ios" };
          window.Capacitor = {
            PluginHeaders: [
              { name: "TrackingTransparency", methods: [{ name: "prepare", rtype: "promise" }] },
              { name: "DeviceProtection", methods: [{ name: "getLogin", rtype: "promise" }] },
              { name: "CapacitorHttp", methods: [{ name: "get", rtype: "promise" }, { name: "request", rtype: "promise" }] },
            ],
            async nativePromise(plugin, method) {
              if (plugin === "TrackingTransparency" && method === "prepare") return { enabled: false };
              window.unexpectedNativeCall = plugin + "." + method;
              throw new Error(window.unexpectedNativeCall);
            },
          };
        });
      }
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
      if (bundledHome) {
        const unexpected = await page.evaluate(() => {
          if (window.Capacitor.getPlatform() !== "ios") throw new Error("Expected iOS startup");
          return window.unexpectedNativeCall;
        });
        if (unexpected) throw new Error(scene + " called " + unexpected);
      }
      if (await page.getAttribute("html", "data-ready") !== scene) throw new Error("Scene failed: " + scene);
      const path = join(output, scene + "-" + slug + ".png");
      await page.screenshot({ path, animations: "disabled" });
      console.log(path);
    } finally {
      await browser.close();
    }
  }
}
