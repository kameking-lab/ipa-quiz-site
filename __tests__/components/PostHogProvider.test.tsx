import { render, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  capture: vi.fn(),
  init: vi.fn(),
  prematureCapture: vi.fn(),
  ready: false,
  pathname: "/sa",
  query: "utm_source=note&utm_campaign=sa-guide",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.pathname,
  useSearchParams: () => new URLSearchParams(mocks.query),
}));

vi.mock("posthog-js", () => ({
  default: { init: mocks.init },
}));

vi.mock("@/lib/posthog", () => ({
  POSTHOG_CONFIG: { key: "phc_test", host: "https://example.invalid" },
  isPostHogConfigured: true,
  setPostHogClient: (client: unknown) => {
    mocks.ready = client !== null;
  },
  posthogCapture: (...args: unknown[]) => {
    if (!mocks.ready) mocks.prematureCapture(...args);
    mocks.capture(...args);
  },
}));

import { PostHogProvider } from "@/components/PostHogProvider";

beforeEach(() => {
  mocks.capture.mockReset();
  mocks.init.mockReset();
  mocks.prematureCapture.mockReset();
  mocks.ready = false;
  mocks.pathname = "/sa";
  mocks.query = "utm_source=note&utm_campaign=sa-guide";
});

describe("PostHogProvider", () => {
  it("waits for the client before recording the first page view and UTM", async () => {
    render(<PostHogProvider />);

    await waitFor(() => {
      expect(mocks.capture).toHaveBeenCalledWith("page_view", {
        path: "/sa?utm_source=note&utm_campaign=sa-guide",
      });
    });

    expect(mocks.prematureCapture).not.toHaveBeenCalled();
    expect(mocks.capture).toHaveBeenCalledWith("referrer_with_utm", {
      utm_source: "note",
      utm_medium: null,
      utm_campaign: "sa-guide",
      landing_path: "/sa",
    });
    expect(mocks.capture).toHaveBeenCalledTimes(2);
  });

  it("keeps order and account information out of billing page views and masks SDK URLs", async () => {
    mocks.pathname = "/billing/cancel";
    mocks.query = "order=private-order&email=private%40example.invalid&returnTo=%2Fq%2Fap";
    render(<PostHogProvider />);
    await waitFor(() => expect(mocks.capture).toHaveBeenCalledWith("page_view", { path: "/billing/cancel" }));
    expect(mocks.init).toHaveBeenCalledWith("phc_test", expect.objectContaining({
      mask_personal_data_properties: true, custom_personal_data_properties: expect.arrayContaining(["order", "email", "returnTo"]),
    }));
    expect(JSON.stringify(mocks.capture.mock.calls)).not.toContain("private");
  });
});

it("sanitizes the installed SDK's outgoing referrer and initial URL properties on return from billing", async () => {
  render(<PostHogProvider />);
  await waitFor(() => expect(mocks.init).toHaveBeenCalled());
  const send = vi.fn<typeof fetch>(async () => Response.json({ status: 1 }));
  vi.stubGlobal("fetch", send);
  const { default: sdk } = await vi.importActual<typeof import("posthog-js")>("posthog-js");
  const referrer = "https://example.invalid/billing/cancel?order=private-order&email=private%40example.invalid";
  const original = location.href;
  const ref = vi.spyOn(document, "referrer", "get").mockReturnValue(referrer);
  history.replaceState({}, "", "/quiz?order=private-order&email=private%40example.invalid");
  try {
    const client = sdk.init("phc_test", {
      ...mocks.init.mock.calls[0][1], persistence: "memory", capture_pageleave: false, disable_compression: true,
      advanced_disable_flags: true, disable_external_dependency_loading: true,
      disable_session_recording: true, disable_surveys: true, capture_performance: false,
    }, "billingTest");
    const payload = client.capture("checkout_canceled", { $set: { $initial_referrer: referrer } },
      { send_instantly: true, $set_once: { $initial_current_url: referrer } });
    expect(payload).toMatchObject({ properties: { $referrer: "https://example.invalid/billing/cancel" } });
    expect(JSON.stringify(payload)).not.toContain("private");
    await waitFor(() => expect(send.mock.calls.some(([, init]) =>
      String(init?.body).includes("checkout_canceled"))).toBe(true));
    expect(JSON.stringify(send.mock.calls)).not.toContain("private");
  } finally {
    vi.unstubAllGlobals();
    ref.mockRestore();
    history.replaceState({}, "", original);
  }
});
