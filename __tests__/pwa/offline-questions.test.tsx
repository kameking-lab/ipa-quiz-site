import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { OfflineHome } from "@/components/offline/OfflineHome";
import { offlineBootstrap } from "@/lib/pwa/offline-bootstrap";
import { LS_KEYS } from "@/lib/storage/keys";
import { saveOfflineQuestions } from "@/lib/storage/offline-questions";
import { OfflineStudyLink, RememberOfflineQuestion } from "@/components/offline/RememberOfflineQuestion";
import { OfflineIndicator } from "@/components/offline/OfflineIndicator";
import { checkFallbackRecovery, watchConnectivity } from "@/lib/pwa/question-cache";

const ready = { id:"ap-1", exam:"ap", href:"/q/ap/2024-spring/am/q1", label:"応用情報 問1" } as const;
const missing = { ...ready, id:"ap-2", href:"/q/ap/2024-spring/am/q2", label:"応用情報 問2" };
beforeEach(()=>{
  localStorage.clear();
  saveOfflineQuestions([ready,missing],1);
  localStorage.setItem(LS_KEYS.lastQuestion,JSON.stringify({exam:"ap",year:2024,season:"spring",session:"am",qNumber:2,answeredAt:1}));
  localStorage.setItem(LS_KEYS.history,JSON.stringify({entries:[],starredIds:[ready.id,missing.id]}));
  vi.spyOn(navigator,"onLine","get").mockReturnValue(false);
  Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: Object.assign(new EventTarget(), {
    controller: { postMessage: ({ paths }: { paths?: string[] }, ports?: MessagePort[]) => {
      if (!paths || !ports) return;
      ports[0].postMessage(paths.filter(path => path === ready.href));
      ports[0].close();
    } },
  }) });
});
afterEach(()=>{
  vi.restoreAllMocks();
  Reflect.deleteProperty(navigator,"serviceWorker");
  localStorage.clear();
  cleanup();
  document.body.replaceChildren();
  document.documentElement.removeAttribute("data-offline-document");
});

it("uses the worker fallback in a new tab even if the browser still reports online", async () => {
  vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
  vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
  document.documentElement.setAttribute("data-offline-document", "");
  render(<>
    <OfflineStudyLink href={missing.href} className="study-link">次の問題へ</OfflineStudyLink>
    <OfflineIndicator />
  </>);
  expect(screen.getByText("オフライン中")).toBeVisible();
  expect(screen.getByRole("link", { name: "保存した問題へ" })).toHaveAttribute("href", "/offline");
  fireEvent(window, new Event("online"));
  expect(screen.queryByText("オフライン中")).toBeNull();
  expect(screen.getByRole("link", { name: "次の問題へ" })).toHaveAttribute("href", missing.href);
});

it("resumes indicators, navigation and saving on network recovery without an online event", async () => {
  vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
  const request = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response("", { status: 503 }))
    .mockResolvedValue(Response.json({ start_url: "/" }));
  const send = vi.spyOn(navigator.serviceWorker.controller!, "postMessage");
  const saves = () => send.mock.calls.filter(([data]) => data.type === "SAVE_QUESTION");
  document.documentElement.setAttribute("data-offline-document", "");
  render(<>
    <OfflineStudyLink href={missing.href} className="study-link">次の問題へ</OfflineStudyLink>
    <RememberOfflineQuestion link={ready} />
    <OfflineHome bootstrap="" />
    <OfflineIndicator />
  </>);
  await waitFor(() => expect(screen.getAllByRole("link", { name: ready.label })).toHaveLength(2));
  expect(request).toHaveBeenCalledWith("/manifest.webmanifest", expect.objectContaining({ cache: "no-store" }));
  expect(screen.getByText("オフライン中")).toBeVisible();
  expect(screen.getByText("オフラインモード")).toBeVisible();
  expect(screen.getByRole("link", { name: "保存した問題へ" })).toBeVisible();
  expect(saves()).toHaveLength(0);
  fireEvent(window, new Event("focus"));
  await screen.findByText("オンラインに復帰しました");
  expect(document.documentElement).not.toHaveAttribute("data-offline-document");
  expect(screen.queryByText("オフライン中")).toBeNull();
  expect(screen.getByRole("link", { name: "次の問題へ" })).toHaveAttribute("href", missing.href);
  expect(saves()).toEqual([[{ type: "SAVE_QUESTION", path: ready.href }]]);
  fireEvent(window, new Event("focus"));
  expect(request).toHaveBeenCalledTimes(2);
});

it("ignores focus after reconnect even before the indicator effect cleans up", () => {
  document.documentElement.setAttribute("data-offline-document", "");
  const request = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("unexpected probe"));
  const unsubscribe = watchConnectivity(vi.fn());
  const stop = checkFallbackRecovery();
  try {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
    fireEvent(window, new Event("online"));
    expect(document.documentElement).not.toHaveAttribute("data-offline-document");
    fireEvent(window, new Event("focus"));
    expect(request).not.toHaveBeenCalled();
  } finally {
    stop?.();
    unsubscribe();
  }
});

it("only links complete questions from the HTML-only first offline launch",async()=>{
  const root = document.createElement("main");
  root.innerHTML = '<span data-offline-status></span><ul data-offline-saved-recent></ul><ul data-offline-saved-stars></ul><div data-offline-saved-last></div><script></script>';
  document.body.append(root);
  vi.spyOn(document,"currentScript","get").mockReturnValue(root.querySelector("script"));
  new Function(offlineBootstrap())();
  await waitFor(()=>expect(root.querySelectorAll("a")).toHaveLength(2));
  expect(Array.from(root.querySelectorAll("a"),a=>a.getAttribute("href"))).toEqual([ready.href,ready.href]);
});
it("filters bookmarks, recent and resume in the hydrated offline page",async()=>{
  render(<OfflineHome bootstrap="" />);
  await waitFor(()=>expect(screen.getAllByRole("link",{name:ready.label})).toHaveLength(2));
  expect(screen.queryByText(missing.label)).toBeNull();
  expect(screen.queryByText("最後の問題に戻る")).toBeNull();
});
it("keeps a working way back at the boundary of the saved questions",async()=>{
  const view = render(<OfflineStudyLink href={ready.href} className="study-link">次の問題へ</OfflineStudyLink>);
  expect(await screen.findByRole("link",{name:"次の問題へ"})).toHaveAttribute("href",ready.href);
  view.rerender(<OfflineStudyLink href={missing.href} className="study-link">次の問題へ</OfflineStudyLink>);
  expect(await screen.findByRole("link",{name:"保存した問題へ"})).toHaveAttribute("href","/offline");
});

it("does not offer a cached adjacent document with only a restored label",async()=>{
  localStorage.clear();
  saveOfflineQuestions([ready]);
  render(<OfflineStudyLink href={ready.href} className="study-link">次の問題へ</OfflineStudyLink>);
  expect(await screen.findByRole("link",{name:"保存した問題へ"})).toHaveAttribute("href","/offline");
});

it.each([true, false])("saves before the cutoff and waits for a new grant on reconnection (allowed: %s)", async allowed => {
  const { QuestionPracticeGate } = await import("@/components/quiz/QuestionPracticeGate");
  vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
  const send = vi.spyOn(navigator.serviceWorker.controller!, "postMessage");
  const saves = () => send.mock.calls.filter(([data]) => data.type === "SAVE_QUESTION");
  let finish!: (response: Response) => void;
  const request = vi.spyOn(globalThis, "fetch").mockImplementation(() => new Promise<Response>(resolve => { finish = resolve; }));
  vi.useFakeTimers();
  try {
    render(<QuestionPracticeGate id={ready.id} enabled={false} startsAt={Date.now() + 1000} offlineLink={ready}>問題</QuestionPracticeGate>);
    expect(request).not.toHaveBeenCalled();
    expect(saves()).toEqual([[{ type: "SAVE_QUESTION", path: ready.href }]]);
    await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
    expect(request).toHaveBeenCalledWith("/api/billing/question", expect.anything());
    navigator.serviceWorker.dispatchEvent(new Event("controllerchange"));
    expect(saves()).toHaveLength(1);
    await act(async () => finish(allowed
      ? Response.json({ question: ready, access: { kind: "guest", freeDaily: 10, remaining: 9, resetAt: "2027-01-01T15:00:00Z", retryAfter: null } })
      : Response.json({ error: "daily_limit" }, { status: 429 })));
    expect(saves()).toHaveLength(allowed ? 2 : 1);
    navigator.serviceWorker.dispatchEvent(new Event("controllerchange"));
    expect(saves()).toHaveLength(allowed ? 3 : 1);
  } finally { vi.useRealTimers(); }
});

it("does not prepare a page refused by the daily quota",async()=>{
  const { QuestionPracticeGate } = await import("@/components/quiz/QuestionPracticeGate");
  const save = vi.spyOn(navigator.serviceWorker.controller!, "postMessage");
  const request = vi.spyOn(globalThis,"fetch").mockResolvedValue(Response.json({error:"daily_limit"},{status:429}));
  render(<QuestionPracticeGate id={ready.id} enabled offlineLink={ready}><span>テスト問題</span></QuestionPracticeGate>);
  await screen.findByRole("region",{name:"本日の無料演習の終了"});
  expect(request).toHaveBeenCalled();
  expect(save).not.toHaveBeenCalled();
});

it("ignores a restored label for bookmarks, history and resume even if the worker reports the URL",async()=>{
  localStorage.clear();
  saveOfflineQuestions([ready]);
  localStorage.setItem(LS_KEYS.history,JSON.stringify({entries:[{id:ready.id,at:1}],starredIds:[ready.id]}));
  localStorage.setItem(LS_KEYS.lastQuestion,JSON.stringify({exam:"ap",year:2024,season:"spring",session:"am",qNumber:1,answeredAt:1}));
  const send = vi.spyOn(navigator.serviceWorker.controller!, "postMessage");
  const root = document.createElement("main");
  root.innerHTML = '<span data-offline-status></span><ul data-offline-saved-recent></ul><ul data-offline-saved-stars></ul><div data-offline-saved-last></div><script></script>';
  document.body.append(root);
  vi.spyOn(document,"currentScript","get").mockReturnValue(root.querySelector("script"));
  new Function(offlineBootstrap())();
  render(<OfflineHome bootstrap="" />);
  await waitFor(()=>expect(screen.getByText("オフラインで開ける問題はありません。")).toBeVisible());
  expect(send).not.toHaveBeenCalled();
  expect(screen.queryAllByRole("link")).toHaveLength(0);
});
