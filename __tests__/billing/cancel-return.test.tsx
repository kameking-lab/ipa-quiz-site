// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { BillingService } from "@/lib/billing/service";
const wiring = vi.hoisted(() => ({ service: null as BillingService | null }));
vi.mock("@/lib/billing/runtime", () => ({
  optionalBillingSession: async () => ({ user: { id: "alice" } }),
  billingIdentity: async () => "alice", // Test-only identity double; no real session or auth claim.
  billingRuntime: () => ({ service: wiring.service! }),
  json: (value: unknown) => Response.json(value),
  billingFailure: () => Response.json({ error: "billing_unavailable" }, { status: 503 }),
}));
import CancelPage from "@/app/billing/cancel/page";
import { GET } from "@/app/api/billing/status/route";
import { BillingService as Service } from "@/lib/billing/service";
import { saveQuizReturn } from "@/lib/billing/quiz-return";
import { fixture } from "./stripe-fixture";
let f: ReturnType<typeof fixture>;
beforeEach(() => {
  f = fixture(); f.config.sourceInstance = "cancel-return-fixture";
  wiring.service = new Service(f.store, f.config, () => new Date("2026-10-26T14:00:00Z"));
  sessionStorage.clear();
  localStorage.setItem("test-learning-history", "existing-history");
  vi.stubGlobal("fetch", vi.fn(async (input: string | URL | Request, options?: RequestInit) => {
    if (String(input) === "/api/funnel" || String(input) === "/api/activity") return new Response(null, { status: 204 });
    if (String(input) !== `/api/billing/status?order=${f.purchase.id}` || (options?.method && options.method !== "GET")) {
      throw Error("unexpected_network_or_mutation");
    }
    return GET(new Request(`http://localhost:3328${input}`));
  }));
});
afterEach(() => { cleanup(); localStorage.clear(); wiring.service = null; vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("cancel return page, real status route/service with memory and identity doubles", () => {
  it.each(["pending", "paid"] as const)("return and refresh preserve %s order, entitlement and history", async state => {
    if (state === "paid") {
      const snapshot = await f.provider.snapshot(f.event(), "offline-paid-fixture");
      await wiring.service!.receive(snapshot!);
    }
    const before = structuredClone({ purchases: f.store.purchases, events: f.store.events, finances: f.store.finances });
    const view = render(await CancelPage({ searchParams: Promise.resolve({ order: f.purchase.id }) }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain(state === "paid" ? "プランをご利用いただけます" : "再購入は不要です"));
    if (state === "paid") {
      view.unmount();
      render(await CancelPage({ searchParams: Promise.resolve({ order: f.purchase.id }) }));
    } else {
      fireEvent.click(screen.getByRole("button", { name: "購入状況を再確認" }));
    }
    await waitFor(() => expect(vi.mocked(fetch).mock.calls.filter(([input]) => String(input).startsWith("/api/billing/status?"))).toHaveLength(2));
    expect(await wiring.service!.status("alice", f.purchase.id)).toMatchObject({ entitled: state === "paid", purchase: { status: state } });
    expect({ purchases: f.store.purchases, events: f.store.events, finances: f.store.finances }).toEqual(before);
    expect(localStorage.getItem("test-learning-history")).toBe("existing-history");
    expect(vi.mocked(fetch).mock.calls.filter(([input]) => String(input).startsWith("/api/billing/")).every(([, init]) => !init?.method || init.method === "GET")).toBe(true);
  });

  it("links to the question saved with the order when the browser has no saved return", async () => {
    const order = f.purchase.id;
    const returnTo = "/q/ap/2023-spring/am/q12";
    saveQuizReturn(sessionStorage, "/q/ap/2023-spring/am/q13", Date.now(), "other-order");
    vi.mocked(fetch).mockImplementation(async input => String(input) === `/api/billing/status?order=${order}`
      ? Response.json({ purchase: { id: order, status: "expired", returnTo } })
      : new Response(null, { status: 204 }));
    render(await CancelPage({ searchParams: Promise.resolve({ order }) }));
    expect(await screen.findByRole("link", { name: "元の問題から再開する" })).toHaveAttribute("href", returnTo);
  });

  it("keeps each tab's question when a second tab reused the same order", async () => {
    const order = f.purchase.id;
    const firstQuestion = "/q/ap/2023-spring/am/q12";
    const secondQuestion = "/q/ap/2023-spring/am/q13";
    const tabStorage = vi.spyOn(window, "sessionStorage", "get");
    vi.mocked(fetch).mockImplementation(async input => String(input) === `/api/billing/status?order=${order}`
      ? Response.json({ purchase: { id: order, status: "expired", returnTo: secondQuestion } })
      : new Response(null, { status: 204 }));

    for (const question of [firstQuestion, secondQuestion]) {
      const data = new Map<string, string>();
      const store = {
        getItem: (key: string) => data.get(key) ?? null,
        setItem: (key: string, value: string) => { data.set(key, value); },
        removeItem: (key: string) => { data.delete(key); },
        clear: () => { data.clear(); },
        key: (index: number) => [...data.keys()][index] ?? null,
        get length() { return data.size; },
      } satisfies Storage;
      saveQuizReturn(store, question, Date.now(), order);
      tabStorage.mockReturnValue(store);
      const tab = render(await CancelPage({ searchParams: Promise.resolve({ order }) }));
      await screen.findByText(/利用期間が満了しました。|決済手続きを中止しました。/);
      expect(screen.getByRole("link", { name: "元の問題から再開する" })).toHaveAttribute("href", question);
      tab.unmount();
    }
  });
});
