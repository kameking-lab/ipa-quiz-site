// @vitest-environment node
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";

const origin = "https://pwa.test";
const source = readFileSync("lib/pwa/sw.js", "utf8");

function worker(version = "build-2") {
  const listeners: Record<string, (event: unknown) => void> = {};
  const stores = new Map<string, Map<string, Response>>();
  const url = (request: Request | string) => new URL(typeof request === "string" ? request : request.url, origin).href;
  const caches = {
    keys: async () => [...stores.keys()],
    delete: vi.fn(async (name: string) => stores.delete(name)),
    open: async (name: string) => {
      if (!stores.has(name)) stores.set(name, new Map());
      const entries = stores.get(name)!;
      return {
        keys: async () => [...entries.keys()].map(key => new Request(key)),
        match: async (request: Request | string) => entries.get(url(request))?.clone(),
        put: async (request: Request | string, response: Response) => { entries.set(url(request), response.clone()); },
        delete: async (request: Request | string) => entries.delete(url(request)),
      };
    },
  };
  const fetch = vi.fn(async () => new Response("new HTML"));
  const self = {
    addEventListener: (name: string, listener: (event: unknown) => void) => { listeners[name] = listener; },
    skipWaiting: vi.fn(), location: { origin }, clients: { claim: vi.fn() },
  };
  runInNewContext(source.replace("__PWA_BUILD_ID__", version), { self, caches, fetch, Response, URL });
  async function lifecycle(name: string) {
    const waits: Promise<unknown>[] = [];
    listeners[name]({ waitUntil: (promise: Promise<unknown>) => waits.push(promise) });
    await Promise.all(waits);
  }
  async function request(path: string, mode = "navigate", headers?: HeadersInit) {
    const waits: Promise<unknown>[] = [];
    let result: Promise<Response> | undefined;
    listeners.fetch({
      request: { url: `${origin}${path}`, method: "GET", mode, headers: new Headers(headers) },
      waitUntil: (promise: Promise<unknown>) => waits.push(promise),
      respondWith: (response: Promise<Response>) => { result = response; },
    });
    const response = await result;
    await Promise.all(waits);
    return response;
  }
  return { caches, stores, fetch, self, listeners, lifecycle, request };
}

describe("build-versioned service worker", () => {
  it("fetches only the offline shell on install and saves pages when visited", async () => {
    const w = worker();
    await w.lifecycle("install");
    expect(w.fetch).toHaveBeenCalledExactlyOnceWith("/offline", { credentials: "same-origin", cache: "no-cache" });
    await w.request("/about");
    expect(await (await w.caches.open("ipa-quiz-pages-build-2")).match("/about")).toBeDefined();
  });

  it("installs immediately and migrates visited pages/chunks before deleting only its own old caches", async () => {
    const w = worker();
    for (const [cache, path] of [["content", "/q/ip/visited"], ["static", "/_next/static/old.js"], ["pages", "/old-page"]]) {
      await (await w.caches.open(`ipa-quiz-${cache}-legacy`)).put(path, new Response("visited"));
    }
    await w.caches.open("another-app");
    await w.caches.open("ipa-quiz-native-study");
    await w.lifecycle("install");
    expect(w.self.skipWaiting).toHaveBeenCalledOnce();
    await w.lifecycle("activate");
    expect(w.self.clients.claim).toHaveBeenCalledOnce();
    expect(await w.caches.keys()).toEqual(expect.arrayContaining(["another-app", "ipa-quiz-native-study", "ipa-quiz-content-build-2"]));
    expect((await w.caches.keys()).some(name => name.endsWith("legacy"))).toBe(false);
    w.fetch.mockRejectedValue(new Error("offline"));
    expect(await (await w.request("/q/ip/visited"))?.text()).toBe("visited");
    expect(await (await w.request("/_next/static/old.js", "cors"))?.text()).toBe("visited");
    expect(await (await w.request("/not-visited"))?.text()).toBe("new HTML"); // /offline
  });

  it("purges private pages from current and legacy stores, including RSC, before a failed migration", async () => {
    const w = worker();
    const paths = ["/admin", "/admin/errors", "/admin/errors?_rsc=test", "/account", "/auth/signin", "/billing/success?order=1"];
    for (const version of ["legacy", "build-2"]) {
      const pages = await w.caches.open(`ipa-quiz-pages-${version}`);
      for (const path of paths) await pages.put(path, new Response("private"));
    }
    const old = await w.caches.open("ipa-quiz-pages-legacy");
    await old.put("/about", new Response("public"));
    const open = w.caches.open;
    vi.spyOn(w.caches, "open").mockImplementation(async name => {
      const cache = await open(name);
      if (name === "ipa-quiz-pages-build-2") cache.put = async () => { throw new Error("quota"); };
      return cache;
    });
    await w.lifecycle("activate");
    expect(await old.match("/about")).toBeDefined();
    for (const path of paths) {
      for (const version of ["legacy", "build-2"]) {
        expect(await (await open(`ipa-quiz-pages-${version}`)).match(path)).toBeUndefined();
      }
      expect(await w.request(path)).toBeUndefined();
    }
    w.fetch.mockRejectedValue(new Error("offline"));
    for (const path of paths) expect(await w.request(path)).toBeUndefined();
  });

  it("does not save a private response at a public URL", async () => {
    const w = worker();
    w.fetch.mockResolvedValue(new Response("private", { headers: { "Cache-Control": "private, no-store" } }));
    expect(await (await w.request("/example"))?.text()).toBe("private");
    w.fetch.mockRejectedValue(new Error("offline"));
    expect((await w.request("/example"))?.type).toBe("error");
  });

  it("does not trim previously visited pages or chunks during a version change", async () => {
    const w = worker();
    for (const [group, count, path] of [["pages", 51, "/ip/"], ["content", 101, "/q/ip/"], ["static", 201, "/_next/static/"]] as const) {
      const old = await w.caches.open(`ipa-quiz-${group}-old`);
      for (let i = 0; i < count; i++) await old.put(`${path}${i}`, new Response(`saved-${i}`));
    }
    await w.lifecycle("install");
    await w.lifecycle("activate");
    w.fetch.mockRejectedValue(new Error("offline"));
    for (const path of ["/ip/0", "/q/ip/0", "/_next/static/0"]) {
      expect(await (await w.request(path))?.text()).toBe("saved-0");
    }
  });

  it.each(["static", "pages", "content"])("keeps old caches and serves their pages/chunks if %s migration runs out of quota", async group => {
    const w = worker();
    for (const [group, path] of [["pages", "/ip"], ["content", "/q/ip/one"], ["static", "/_next/static/one.js"]]) {
      await (await w.caches.open(`ipa-quiz-${group}-old`)).put(path, new Response("saved"));
    }
    await w.lifecycle("install");
    const open = w.caches.open;
    vi.spyOn(w.caches, "open").mockImplementation(async name => {
      const cache = await open(name);
      if (name === `ipa-quiz-${group}-build-2`) cache.put = async () => { throw new Error("quota"); };
      return cache;
    });
    await w.lifecycle("activate");
    expect(w.caches.delete).not.toHaveBeenCalled();
    expect(w.self.clients.claim).toHaveBeenCalledOnce();
    w.fetch.mockRejectedValue(new Error("offline"));
    for (const path of ["/ip", "/q/ip/one", "/_next/static/one.js"]) {
      expect(await (await w.request(path))?.text()).toBe("saved");
    }
  });

  it.each(["/", "/q/ip/one", "/essays/ap/one", "/blog/article", "/q/ip/one?_rsc=v2"])("revalidates %s online and uses its saved response offline", async path => {
    const w = worker();
    const mode = path.includes("_rsc") ? "cors" : "navigate";
    expect(await (await w.request(path, mode))?.text()).toBe("new HTML");
    w.fetch.mockResolvedValue(new Response("new deployment"));
    expect(await (await w.request(path, mode))?.text()).toBe("new deployment");
    expect(w.fetch).toHaveBeenLastCalledWith(expect.anything(), { cache: "no-cache" });
    w.fetch.mockRejectedValue(new Error("offline"));
    expect(await (await w.request(path, mode))?.text()).toBe("new deployment");
  });

  it("reuses versioned images and revalidates mutable image URLs", async () => {
    const w = worker();
    const room = "/_next/static/immutable/media/study-room-white.af2e9bb1.webp";
    const logo = "/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fchihuahua-icon-192.70c088d0.png&w=48&q=75";
    const mutable = "/_next/image?url=%2Fbrand%2Fchihuahua-icon-192.png&w=48&q=75";
    const home = "/images/home/event-scenes/halloween.webp";
    for (const path of [room, logo, mutable, home]) await w.request(path, "cors");
    w.fetch.mockImplementation(async () => new Response("updated"));
    for (const path of [room, logo]) expect(await (await w.request(path, "cors"))?.text()).toBe("new HTML");
    expect(await (await w.request(mutable, "cors"))?.text()).toBe("updated");
    expect(await (await w.request(home, "cors"))?.text()).toBe("updated");
    expect(w.fetch).toHaveBeenLastCalledWith(expect.objectContaining({ url: origin + home }), { cache: "no-cache" });
    expect(w.fetch).toHaveBeenCalledTimes(6);
  });

  it("keeps HTTP errors online, never substitutes an offline HTML shell for RSC and bypasses API/SW", async () => {
    const w = worker();
    w.fetch.mockResolvedValue(new Response("unavailable", { status: 503 }));
    expect((await w.request("/"))?.status).toBe(503);
    w.fetch.mockRejectedValue(new Error("offline"));
    expect((await w.request("/q/ip/one?_rsc=new", "cors"))?.type).toBe("error");
    expect(await w.request("/api/auth/session")).toBeUndefined();
    expect(await w.request("/api/billing/status")).toBeUndefined();
    expect(await w.request("/api/mobile/session")).toBeUndefined();
    expect(await w.request("/sw.js")).toBeUndefined();
    expect(await w.request("/manifest.webmanifest")).toBeUndefined();
  });

  it("does not lose a successful network response when storage is full", async () => {
    const w = worker();
    vi.spyOn(w.caches, "open").mockRejectedValue(new Error("quota"));
    expect(await (await w.request("/"))?.text()).toBe("new HTML");
  });

  it("bounds RSC variants of the home page while retaining the offline shell", async () => {
    const w = worker();
    await w.lifecycle("install");
    for (let i = 0; i < 55; i++) await w.request(`/?_rsc=${i}`, "cors");
    const pages = await w.caches.open("ipa-quiz-pages-build-2");
    expect(await pages.keys()).toHaveLength(50);
    expect(await pages.match("/offline")).toBeDefined();
  });

  it("answers with the build version, stable across worker restarts", () => {
    const reply = vi.fn();
    worker().listeners.message({ data: { type: "GET_VERSION" }, ports: [{ postMessage: reply }] });
    expect(reply).toHaveBeenCalledWith({ version: "build-2" });
    worker("build-3").listeners.message({ data: { type: "GET_VERSION" }, ports: [{ postMessage: reply }] });
    expect(reply).toHaveBeenLastCalledWith({ version: "build-3" });
  });
});
