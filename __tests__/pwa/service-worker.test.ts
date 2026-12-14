// @vitest-environment node
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createInlinedDataReadableStream } from "next/dist/server/app-render/use-flight-response";
import { describe, expect, it, vi } from "vitest";
import { requiredQuestionScripts } from "../../tests/e2e/helpers/question-chunks";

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
  runInNewContext(source.replace("__PWA_BUILD_ID__", version), { self, caches, fetch, Response, URL, atob, crypto });
  async function lifecycle(name: string) {
    const waits: Promise<unknown>[] = [];
    listeners[name]({ waitUntil: (promise: Promise<unknown>) => waits.push(promise) });
    await Promise.all(waits);
  }
  async function request(path: string, mode = "navigate", headers?: HeadersInit, referrer?: string, client = "") {
    const waits: Promise<unknown>[] = [];
    let result: Promise<Response> | undefined;
    listeners.fetch({
      clientId: mode === "navigate" ? "" : client,
      resultingClientId: mode === "navigate" ? client : "",
      request: { url: `${origin}${path}`, method: "GET", mode, headers: new Headers(headers), referrer },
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
    vi.spyOn(w.caches, "keys").mockRejectedValue(new Error("storage disabled"));
    w.fetch.mockResolvedValueOnce(new Response("image"));
    expect(await (await w.request("/image.png", "cors", undefined, origin + question, "tab"))?.text()).toBe("image");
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

async function message(w:ReturnType<typeof worker>, data:unknown) {
  const waits:Promise<unknown>[] = [];
  const reply = vi.fn();
  w.listeners.message({data,ports:[{postMessage:reply}],waitUntil:(job:Promise<unknown>)=>waits.push(job)});
  await Promise.all(waits);
  return reply.mock.calls[0]?.[0];
}
const documentResponse = (images:string[]) => new Response(
  `<link rel="stylesheet" href="/_next/static/question.css"><script src="/_next/static/grade.js" async=""></script><main data-offline-assets="${encodeURIComponent(JSON.stringify(images))}">問題と解説</main>`,
  {headers:{"Content-Type":"text/html; charset=utf-8"}}
);
it("warms a router-only visit and checks lazy figures, grading chunks and the full document again after eviction",async()=>{
  const w = worker();
  const path = "/q/ap/2024-spring/am/q1";
  const check = () => message(w,{type:"CHECK_QUESTIONS",paths:[path,"/q/ip/unvisited"]});
  const figures = ["/images/stem.png","/images/choice.png","/images/explanation.png"];
  w.fetch.mockResolvedValueOnce(new Response("Flight",{headers:{"Content-Type":"text/x-component"}}));
  await w.request(path+"?_rsc=abc","cors");
  expect(await check()).toEqual([]);
  w.fetch.mockResolvedValueOnce(documentResponse(figures))
    .mockResolvedValueOnce(new Response("body{}",{headers:{"Content-Type":"text/css"}}))
    .mockResolvedValueOnce(new Response("grade()",{headers:{"Content-Type":"application/javascript"}}))
    .mockImplementation(async()=>new Response("image",{headers:{"Content-Type":"image/png"}}));
  await message(w,{type:"SAVE_QUESTION",path});
  expect(await check()).toEqual([path]);
  w.fetch.mockRejectedValue(new Error("airplane mode"));
  expect(await (await w.request(path))?.text()).toContain("問題と解説");
  for(const image of figures) expect(await (await w.request(image,"cors"))?.text()).toBe("image");
  expect(await (await w.request("/_next/static/grade.js","cors"))?.text()).toBe("grade()");
  for(const [cache,url] of [["figures",figures[2]],["static","/_next/static/grade.js"],["content",path]]) {
    const entries = await w.caches.open("ipa-quiz-"+cache+"-build-2");
    const original = (await entries.match(url))!;
    await entries.delete(url);
    expect(await check()).toEqual([]);
    await entries.put(url,original);
  }
});
it("rejects unrelated HTML, API and external asset paths without fetching them",async()=>{
  const w = worker();
  const path = "/q/ip/question";
  const cache = await w.caches.open("ipa-quiz-content-build-2");
  for(const page of [new Response("fallback"),documentResponse(["/api/private.png"]),documentResponse(["https://example.com/a.png"])]) {
    await cache.put(path,page);
    expect(await message(w,{type:"CHECK_QUESTIONS",paths:[path]})).toEqual([]);
  }
  await message(w,{type:"SAVE_QUESTION",path});
  await message(w,{type:"SAVE_QUESTION",path:"/api/private"});
  expect(w.fetch).not.toHaveBeenCalled();
});

const question = "/q/ap/2024-spring/am/q1";
const checkQuestion = (w: ReturnType<typeof worker>) => message(w,{type:"CHECK_QUESTIONS",paths:[question]});
const saveQuestion = (w: ReturnType<typeof worker>) => message(w,{type:"SAVE_QUESTION",path:question});
const css = () => new Response("body{}",{headers:{"Content-Type":"text/css"}});
const js = () => new Response("grade()",{headers:{"Content-Type":"application/javascript"}});

it("keeps a repeated paper slot separate from its canonical redirect", async () => {
  const w = worker();
  const path = question + "?paper=1";
  w.fetch.mockResolvedValueOnce(documentResponse([])).mockResolvedValueOnce(css()).mockResolvedValueOnce(js());
  await message(w, { type: "SAVE_QUESTION", path });
  expect(await message(w, { type: "CHECK_QUESTIONS", paths: [question, path] })).toEqual([path]);
  w.fetch.mockRejectedValue(new Error("offline"));
  expect(await (await w.request(path + "&utm_source=history"))?.text()).toContain("問題と解説");
  expect(await (await w.request(question))?.text()).not.toContain("問題と解説");
});

it.each(["private", "no-store"])("does not publish a %s document even after a grant", async policy => {
  const w = worker();
  const page = documentResponse([]);
  page.headers.set("Cache-Control", policy);
  w.fetch.mockResolvedValueOnce(page).mockResolvedValueOnce(css()).mockResolvedValueOnce(js());
  await saveQuestion(w);
  expect(w.fetch).toHaveBeenCalledOnce();
  expect(await checkQuestion(w)).toEqual([]);
});

it("retains the oldest shared grading script when adding a stylesheet to a full cache", async () => {
  const w = worker();
  const cache = await w.caches.open("ipa-quiz-static-build-2");
  const grade = "/_next/static/grade.js";
  await cache.put(grade, js());
  for (let i = 0; i < 199; i++) await cache.put(`/_next/static/optional-${i}.js`, js());
  w.fetch.mockResolvedValueOnce(documentResponse([])).mockResolvedValueOnce(css());
  await saveQuestion(w);

  expect(await cache.keys()).toHaveLength(200);
  expect(await cache.match("/_next/static/optional-0.js")).toBeUndefined();
  w.fetch.mockResolvedValueOnce(js());
  await w.request("/_next/static/late-idle.js", "cors");
  expect(await cache.keys()).toHaveLength(200);
  w.fetch.mockRejectedValue(new Error("offline"));
  expect(await checkQuestion(w)).toEqual([question]);
  expect(await (await w.request(question))?.text()).toContain("問題と解説");
  expect(await (await w.request(grade, "cors"))?.text()).toBe("grade()");
  expect(await (await w.request("/_next/static/question.css", "cors"))?.text()).toBe("body{}");
});

it("marks only offline navigations to saved questions and the offline shell", async () => {
  const w = worker();
  const shell = "<!DOCTYPE html><html lang=\"ja\"><body>演習</body></html>";
  const html = shell.replace("演習", await documentResponse([]).text());
  const page = (body: string) => new Response(body, {
    headers: { "Content-Type": "text/html", "Content-Encoding": "gzip", "Content-Length": "123" },
  });
  w.fetch.mockResolvedValueOnce(page(shell));
  await w.lifecycle("install");
  w.fetch.mockResolvedValueOnce(page(html)).mockResolvedValueOnce(css()).mockResolvedValueOnce(js());
  await saveQuestion(w);
  w.fetch.mockResolvedValueOnce(page(html));
  expect(await (await w.request(question))?.text()).toBe(html);
  w.fetch.mockRejectedValue(new Error("offline"));
  for (const path of [question, "/offline", "/unvisited"]) {
    const response = await w.request(path);
    expect(await response?.text()).toBe((path === question ? html : shell).replace("<html ", "<html data-offline-document "));
    expect(response?.headers.has("content-encoding")).toBe(false);
    expect(response?.headers.has("content-length")).toBe(false);
  }
  expect(await (await (await w.caches.open("ipa-quiz-content-build-2")).match(question))?.text()).toBe(html);
});

it("requires a grading chunk split across Next Flight scripts before publishing and after eviction", async () => {
  const w = worker();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const part of ['1:I[42,["static/imm', 'utable/chunks/ans', 'wer.js"],"Answer"]']) {
        controller.enqueue(new TextEncoder().encode(part));
      }
      controller.close();
    },
  });
  const flight = await new Response(createInlinedDataReadableStream(stream, undefined, null)).text();
  expect(flight).not.toContain("answer.js");
  const html = await documentResponse([]).text() + flight;
  const page = () => new Response(html, { headers: { "Content-Type": "text/html" } });
  const chunk = "/_next/static/immutable/chunks/answer.js";
  expect(requiredQuestionScripts([html])).toEqual(["/_next/static/grade.js", chunk]);
  w.fetch.mockResolvedValueOnce(page()).mockResolvedValueOnce(css()).mockResolvedValueOnce(js())
    .mockRejectedValueOnce(new Error("missing grading chunk"));
  await saveQuestion(w);
  expect(w.fetch).toHaveBeenLastCalledWith(chunk, { cache: "no-cache" });
  expect(await checkQuestion(w)).toEqual([]);
  w.fetch.mockResolvedValueOnce(page()).mockResolvedValueOnce(css()).mockResolvedValueOnce(js()).mockResolvedValueOnce(js());
  await saveQuestion(w);
  expect(await checkQuestion(w)).toEqual([question]);
  const cache = await w.caches.open("ipa-quiz-static-build-2");
  const optional = "/_next/static/immutable/chunks/idle.js";
  await cache.put(optional, js());
  const required = new Set(requiredQuestionScripts([html]));
  for (const request of await cache.keys()) {
    const { pathname } = new URL(request.url);
    if (pathname.endsWith(".js") && !required.has(pathname)) await cache.delete(request);
  }
  expect(await cache.match(optional)).toBeUndefined();
  expect(await checkQuestion(w)).toEqual([question]);
  expect(await cache.delete(chunk)).toBe(true);
  expect(await checkQuestion(w)).toEqual([]);
});

it("never turns a normal visit or a migrated page into a grant, even with every dependency cached",async()=>{
  const w = worker();
  await w.lifecycle("install");
  const old = await w.caches.open("ipa-quiz-content-old");
  await old.put(question,documentResponse([]));
  await w.lifecycle("activate");
  w.fetch.mockResolvedValueOnce(documentResponse([])).mockResolvedValueOnce(css()).mockResolvedValueOnce(js());
  await w.request(question);
  await w.request("/_next/static/question.css","cors");
  await w.request("/_next/static/grade.js","cors");
  expect(await checkQuestion(w)).toEqual([]);
  w.fetch.mockRejectedValue(new Error("offline"));
  for (const path of [question,question+"?from=bookmark",question+"/"]) {
    expect(await (await w.request(path))?.text()).toBe("new HTML"); // /offline
  }
  expect((await w.request(question+"?_rsc=1","cors"))?.type).toBe("error");
});

it.each([
  ["Flight", "static/chunks"],
  ["Flight", "static/immutable/chunks"],
  ["Turbopack", "static/immutable/chunks"],
])("revalidates migrated HTML and publishes the new document only after all %s chunks (%s) and figures arrive",async(source, directory)=>{
  const w = worker();
  const legacy = await w.caches.open("ipa-quiz-content-old");
  await legacy.put(question,new Response("<main>旧版</main>",{headers:{"Content-Type":"text/html"}}));
  await w.lifecycle("install");
  await w.lifecycle("activate");
  const oldPage = documentResponse([]);
  w.fetch.mockResolvedValueOnce(oldPage).mockResolvedValueOnce(css()).mockResolvedValueOnce(js());
  await saveQuestion(w);
  expect(w.fetch).toHaveBeenCalledWith(question,{cache:"no-cache"});
  expect(await checkQuestion(w)).toEqual([question]);

  const chunk = `/_next/${directory}/answer.js`;
  const bootstrap = source === "Flight"
    ? `self.__next_f.push([1,${JSON.stringify(`1:I[42,["${directory}/answer.js"],"Answer"]`)}])`
    : `(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push(["${directory}/answer.js"]);`;
  const html = (await documentResponse(["/answer.svg"]).text()).replace("問題と解説","新版") +
    `<script>${bootstrap}</script>`;
  const updated = () => new Response(html,{headers:{"Content-Type":"text/html"}});
  w.fetch.mockResolvedValueOnce(updated()).mockResolvedValueOnce(js()).mockRejectedValueOnce(new Error("lost connection"));
  await saveQuestion(w);
  expect(await checkQuestion(w)).toEqual([question]);
  w.fetch.mockRejectedValueOnce(new Error("offline"));
  expect(await (await w.request(question))?.text()).toContain("問題と解説");

  w.fetch.mockResolvedValueOnce(updated()).mockResolvedValueOnce(js())
    .mockResolvedValueOnce(new Response("<svg/>",{headers:{"Content-Type":"image/svg+xml"}}));
  await saveQuestion(w);
  expect(await checkQuestion(w)).toEqual([question]);
  w.fetch.mockRejectedValue(new Error("offline"));
  expect(await (await w.request(question))?.text()).toContain("新版");
  const cache = await w.caches.open("ipa-quiz-static-build-2");
  expect(await cache.delete(chunk)).toBe(true);
  expect(await checkQuestion(w)).toEqual([]);
  expect(await (await w.request(question))?.text()).toBe("new HTML");
});

it("pins lazy figures to the offline client across recovery and a new save in another tab", async () => {
  const w = worker();
  const url = "/answer.svg";
  const image = (edition: string) => new Response(edition, { headers: { "Content-Type": "image/svg+xml" } });
  const load = (client: string) => w.request(url, "cors", undefined, origin + question, client);
  w.fetch.mockResolvedValueOnce(documentResponse([url])).mockResolvedValueOnce(css())
    .mockResolvedValueOnce(js()).mockResolvedValueOnce(image("old figure"));
  await saveQuestion(w);
  w.fetch.mockRejectedValueOnce(new Error("offline"));
  expect(await (await w.request(question, "navigate", undefined, undefined, "saved-tab"))?.text()).toContain("問題と解説");

  w.fetch.mockImplementation(async () => image("online figure"));
  expect(await (await load("saved-tab"))?.text()).toBe("old figure");
  expect(await (await load("online-tab"))?.text()).toBe("online figure");
  w.fetch.mockResolvedValueOnce(documentResponse([url])).mockResolvedValueOnce(image("new figure"));
  await saveQuestion(w);
  w.fetch.mockRejectedValueOnce(new Error("offline"));
  await w.request(question, "navigate", undefined, undefined, "new-tab");
  expect(await (await load("new-tab"))?.text()).toBe("new figure");
  expect(await (await load("saved-tab"))?.text()).toBe("old figure");
  expect(await (await w.caches.open("ipa-quiz-figures-build-2")).delete(url)).toBe(true);
  expect((await load("saved-tab"))?.type).toBe("error");
  expect(await (await load("new-tab"))?.text()).toBe("new figure");
});

it.each([["figure", false], ["HTML", false], ["HTML", true]] as const)(
  "keeps the previous document and both figures on a %s write failure (full cache: %s)", async (failure, atCapacity) => {
  const w = worker();
  const paths = ["/stem.svg", "/answer.svg"];
  const figures = "ipa-quiz-figures-build-2";
  const page = async (edition: string) => new Response(
    (await documentResponse(paths).text()).replace("問題と解説", edition),
    { headers: { "Content-Type": "text/html" } },
  );
  const image = (text: string) => new Response(text, { headers: { "Content-Type": "image/svg+xml" } });
  w.fetch.mockResolvedValueOnce(await page("old")).mockResolvedValueOnce(css()).mockResolvedValueOnce(js())
    .mockResolvedValueOnce(image("old stem")).mockResolvedValueOnce(image("old answer"));
  await saveQuestion(w);
  expect(await checkQuestion(w)).toEqual([question]);
  // Exercise rollback even when staging the replacement forces a trim.
  const figuresCache = await w.caches.open(figures);
  if (atCapacity) {
    for (let i = paths.length; i < 400; i++) await figuresCache.put(`/old-${i}.svg`, image("other"));
  }
  const open = w.caches.open;
  const failed = vi.fn();
  const spy = vi.spyOn(w.caches, "open").mockImplementation(async name => {
    const cache = await open(name);
    const put = cache.put;
    cache.put = async (key, response) => {
      if (failure === "HTML" ? name === "ipa-quiz-content-build-2" : name === figures && String(key).endsWith(paths[1])) {
        failed();
        throw new Error("quota");
      }
      await put(key, response);
    };
    return cache;
  });
  const update = async () => {
    w.fetch.mockResolvedValueOnce(await page("new")).mockResolvedValueOnce(image("new stem"))
      .mockResolvedValueOnce(image("new answer"));
    await saveQuestion(w);
  };
  const checkEdition = async (edition: string) => {
    w.fetch.mockRejectedValue(new Error("offline"));
    expect(await checkQuestion(w)).toEqual([question]);
    expect(await (await w.request(question))?.text()).toContain(edition);
    for (const [i, path] of paths.entries()) {
      const response = await w.request(path, "cors", undefined, origin + question);
      expect(await response?.text()).toBe(edition + (i ? " answer" : " stem"));
    }
  };
  await update();
  spy.mockRestore();
  expect(failed).toHaveBeenCalledOnce();
  const remaining = await figuresCache.keys();
  expect(remaining).toHaveLength(atCapacity ? 398 : 2);
  expect(remaining.filter(key => paths.some(path => key.url.endsWith(path)))).toHaveLength(2);
  // A normal online request for the same URL cannot replace the old bytes.
  w.fetch.mockResolvedValueOnce(image("online"));
  expect(await (await w.request(paths[0], "cors"))?.text()).toBe("online");
  await checkEdition("old");
  await update();
  await checkEdition("new");
  const cache = await open(figures);
  const latest = (await cache.keys()).filter(key => key.url.endsWith(paths[0])).at(-1)!;
  expect(await (await cache.match(latest))?.text()).toBe("new stem");
  expect(await cache.delete(latest)).toBe(true);
  expect(await checkQuestion(w)).toEqual([]);
  expect((await w.request(paths[0], "cors", undefined, origin + question))?.type).toBe("error");
});

it("rejects untrusted assets in a newly fetched canonical document",async()=>{
  const w = worker();
  for(const path of ["/api/private.png","https://example.com/file.png"]) {
    w.fetch.mockResolvedValueOnce(documentResponse([path]));
    await saveQuestion(w);
    expect(await checkQuestion(w)).toEqual([]);
  }
  expect(w.fetch).toHaveBeenCalledTimes(2);
  expect(w.fetch).toHaveBeenCalledWith(question,{cache:"no-cache"});
});
