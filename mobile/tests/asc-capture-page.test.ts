import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { expect, it, vi } from "vitest";
import { PLAN_OFFER } from "../../lib/billing/plan-offer";
import { AI_QUOTA_COPY_SHORT } from "../../lib/constants/ai-quota";
import { devices, screens, shots106 } from "../asc/capture.json";
import { images } from "../fastlane/screenshots/manifest.json";

const controller = readFileSync(new URL("../ios-assets/QualificationBridgeViewController.swift", import.meta.url), "utf8");
const script = controller.match(/static let pageScript = #"""\n([\s\S]*?)\n"""#/)![1];

function fixture(route = "/review") {
  let now = 0;
  const element = (textContent = "") => ({
    textContent, innerText: textContent, disabled: false, children: [],
    getClientRects: () => [1], getBoundingClientRect: () => ({ top: 10, bottom: 100 }),
    scrollIntoView: vi.fn(), click: vi.fn(), getAttribute: vi.fn(() => "true"),
  });
  const target = element();
  const filter = element("IT・情報処理");
  const main = element("復習キューはまだ空です 総問題数 0");
  const selectors: Record<string, unknown> = {
    'main h1': target, main, '#choose-qualification': target,
    '[aria-label="iPhoneの学習機能"]': element(),
    '#qualification-results a[href="/ap"]': element(),
    'input[type=time]': target, 'main[data-mobile-ready=true]': main,
  };
  const dialogs: ReturnType<typeof element>[] = [];
  const loading: ReturnType<typeof element>[] = [];
  const context = {
    location: { origin: route === "reminder" ? "capacitor://localhost" : "https://www.kakomon-ai.jp", pathname: route },
    document: {
      readyState: "complete", fonts: { status: "loaded" },
      body: { innerText: "actual anonymous UI", scrollHeight: 900 },
      images: [] as { complete: boolean; naturalWidth: number; getBoundingClientRect: () => { top: number; bottom: number } }[],
      activeElement: { blur: vi.fn() },
      querySelector: (selector: string) => selectors[selector],
      querySelectorAll: (selector: string) => selector === '#choose-qualification button' ? [filter]
        : selector === '[role=dialog],dialog[open]' ? dialogs
        : selector === 'main p,main span,main div' ? loading : [],
    },
    window: { Capacitor: { isPluginAvailable: vi.fn(() => true) } },
    Date: { now: () => now }, scrollY: 100, innerHeight: 800, captureRequest: { route },
  };
  return { context, selectors, dialogs, loading, element, filter, main, target,
    tick: (time = 0) => { now = time; return runInNewContext(`(() => {${script}\n})()`, context); } };
}

it("requires exact trusted origin, route, document completion and native tools", () => {
  const f = fixture();
  f.context.location.origin = "https://evil.invalid";
  expect(f.tick()).toBe("waiting for expected URL");
  f.context.location.origin = "https://www.kakomon-ai.jp";
  f.context.location.pathname = "/auth/signin";
  expect(f.tick()).toBe("waiting for expected URL");
  f.context.location.pathname = "/review";
  f.context.document.readyState = "loading";
  expect(f.tick()).toBe("waiting for document");
  f.context.document.readyState = "complete";
  delete f.selectors['[aria-label="iPhoneの学習機能"]'];
  expect(f.tick()).toBe("waiting for native online tools");
});

it("requires the Local Notifications bridge before capturing the bundled reminder screen", () => {
  const f = fixture("reminder");
  f.context.window.Capacitor.isPluginAvailable.mockReturnValue(false);
  expect(f.tick()).toBe("waiting for local notifications bridge");
  expect(f.context.window.Capacitor.isPluginAvailable).toHaveBeenCalledWith("LocalNotifications");
  f.context.window.Capacitor.isPluginAvailable.mockReturnValue(true);
  expect(f.tick(1000)).toBe("waiting for stable layout");
  expect(f.tick(3000)).toBe("ready");
});

it("holds the bundled screen only for the guarded simulator capture", () => {
  const source = controller.match(/#if ASC_CAPTURE && DEBUG && targetEnvironment\(simulator\)\s+if ASCCapture\.isActive, let webView = webView \{\s+\/\/[^\n]*\n\s+let source = "([^"]+)"/)?.[1];
  expect(source).toBeDefined();
  for (const [protocol, hostname, bundled] of [["capacitor:", "localhost", true], ["https:", "www.kakomon-ai.jp", undefined]]) {
    const window: { __ascCaptureLocal?: boolean } = {};
    runInNewContext(source!, { window, location: { protocol, hostname } });
    expect(window.__ascCaptureLocal).toBe(bundled);
  }
});

it("waits for review's actual empty response and dashboard data instead of their headings", () => {
  for (const route of ["/review", "/account/dashboard"]) {
    const f = fixture(route);
    f.main.innerText = "読み込み中...";
    expect(f.tick()).toMatch(/waiting for actual/);
    expect(f.tick(5000)).toMatch(/waiting for actual/);
    f.main.innerText = "復習キューはまだ空です 総問題数 0";
    expect(f.tick(6000)).toBe("waiting for stable layout");
    expect(f.tick(8000)).toBe("ready");
  }
});

it("waits for visible images, fonts, and two seconds of settled content", () => {
  const f = fixture();
  f.context.document.fonts.status = "loading";
  expect(f.tick()).toBe("waiting for fonts");
  f.context.document.fonts.status = "loaded";
  const image = { complete: false, naturalWidth: 0, getBoundingClientRect: () => ({ top: 20, bottom: 50 }) };
  f.context.document.images.push(image);
  expect(f.tick(1000)).toBe("waiting for visible images");
  image.complete = true; image.naturalWidth = 100;
  expect(f.tick(2000)).toBe("waiting for stable layout");
  f.context.document.body.innerText = "late hydration update";
  expect(f.tick(3500)).toBe("waiting for stable layout");
  expect(f.tick(5000)).toBe("waiting for stable layout");
  expect(f.tick(5500)).toBe("ready");
  expect(f.target.scrollIntoView).toHaveBeenCalledWith({ block: "start", behavior: "instant" });
});

it("applies the real IT filter and waits for its React state and result", () => {
  const f = fixture("/");
  f.filter.getAttribute.mockReturnValue("false");
  expect(f.tick()).toBe("selecting IT filter");
  expect(f.filter.click).toHaveBeenCalledOnce();
  f.filter.getAttribute.mockReturnValue("true");
  delete f.selectors['#qualification-results a[href="/ap"]'];
  expect(f.tick()).toBe("waiting for qualifications");
  f.selectors['#qualification-results a[href="/ap"]'] = f.target;
  expect(f.tick(1000)).toBe("waiting for stable layout");
  expect(f.tick(3000)).toBe("ready");
});

it("only rejects privacy consent or skips onboarding; unknown dialogs block capture", () => {
  const f = fixture();
  const reject = f.element("同意しない"), accept = f.element("同意する"), skip = f.element("スキップして閉じる");
  const dialog = Object.assign(f.element("Cookie consent"), { querySelectorAll: () => [accept, reject] });
  f.dialogs.push(dialog);
  expect(f.tick()).toBe("dismissing dialog");
  expect(reject.click).toHaveBeenCalledOnce();
  expect(accept.click).not.toHaveBeenCalled();
  dialog.innerText = "目標の試験区分を選ぶ";
  dialog.querySelectorAll = () => [skip];
  expect(f.tick()).toBe("dismissing dialog");
  expect(skip.click).toHaveBeenCalledOnce();
  dialog.querySelectorAll = () => [accept];
  expect(f.tick(10000)).toBe("blocked by unknown dialog");
  expect(accept.click).not.toHaveBeenCalled();
});

it("captures the existing reminder UI without clicking its notification controls", () => {
  const f = fixture("reminder");
  expect(f.tick()).toBe("waiting for stable layout");
  expect(f.tick(2000)).toBe("ready");
  expect(f.target.click).not.toHaveBeenCalled();
  delete f.selectors['main[data-mobile-ready=true]'];
  expect(f.tick(3000)).toBe("waiting for screen");
});

it("blocks visible loading text even when heading, tools and layout are already settled", () => {
  const f = fixture("/ap");
  f.loading.push(f.element("読み込み中..."));
  expect(f.tick()).toBe("waiting for loading indicator");
  expect(f.tick(60000)).toBe("waiting for loading indicator");
  f.loading.length = 0;
  expect(f.tick(61000)).toBe("waiting for stable layout");
  expect(f.tick(63000)).toBe("ready");
});

it("keeps all launch parsing and automation inside the dedicated simulator compilation guard", () => {
  const helper = controller.slice(controller.indexOf("#if ASC_CAPTURE && DEBUG && targetEnvironment(simulator)\nprivate final class ASCCapture"), controller.indexOf("@objc(QualificationBridgePlugin)"));
  expect(helper).toContain('ProcessInfo.processInfo.arguments');
  expect(helper).toContain('UUID(uuidString: token)');
  expect(helper).toContain('value("-ascCaptureRoute")');
  expect(helper).toContain('value("-ascCaptureToken")');
  expect(helper).toContain('subsystem: "jp.kakomon-ai.app.asc-capture"');
  expect(helper).toContain('ASC_CAPTURE_%{public}@ %{public}@ %{public}@');
  expect(helper).toContain('type: .default');
  expect(helper).toContain('try data.write(to: path, options: .atomic)');
  expect(helper).toContain('static let routes = ["/", "/ap", "/review", "/account/dashboard", "reminder"]');
  expect(helper.trimEnd()).toMatch(/#endif$/);
  const gate = controller.slice(controller.indexOf("enum ASCCaptureGate"), controller.indexOf("private final class ASCCapture"));
  expect(gate).toContain("#else\n        return false\n        #endif");
  for (const forbidden of ['fetch(', 'XMLHttpRequest', 'setItem(', 'requestPermission', 'requestPermissions', '/api/', '/q/', '/quiz']) expect(script).not.toContain(forbidden);
});

it("lists all seven scenes in capture order with the current free allowances on both devices", () => {
  expect(screens).toEqual(shots106);
  expect(screens).toHaveLength(7);
  expect(images).toHaveLength(14);
  for (const device of devices) {
    const listing = images.filter(image => image.file.endsWith(`-${device.slug}.jpg`));
    expect(listing.map(image => image.scene)).toEqual(screens);
    expect(listing.find(image => image.scene === "03-ai")?.bubble).toBe(AI_QUOTA_COPY_SHORT);
    expect(listing.find(image => image.scene === "04-free")?.headline).toEqual([
      `まずは1日${PLAN_OFFER.freeDaily}問`, "無料で解ける",
    ]);
  }
});

it.each(shots106)("requires the exact local receipt for %s", scene => {
  const f = fixture("shot-" + scene);
  const dataset: Record<string, string> = {};
  Object.assign(f.context.document, { documentElement: { dataset } });
  expect(f.tick()).toBe("waiting for local app");
  expect(dataset.scene).toBeUndefined();
  f.context.location.origin = "capacitor://localhost";
  expect(f.tick()).toBe("waiting for scene");
  expect(dataset.scene).toBe(scene);
  dataset.ready = "another-scene";
  expect(f.tick()).toBe("waiting for scene");
  dataset.ready = dataset.scene;
  expect(f.tick()).toBe("ready");
  dataset.failed = dataset.scene;
  expect(f.tick()).toBe("scene-failed");
});
