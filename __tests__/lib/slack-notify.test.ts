import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { sendSlackMessage } from "@/lib/notify/slack";

// Characterization tests for the shared Slack Incoming Webhook sender used to
// forward inbound user signals (feedback / comments / ratings / contact).
// Contract: NEVER throws, returns a boolean, posts {text} by default; when the
// webhook URL is unset it logs (not silently lost) and returns false.

function mockFetch(handler: (input: string | URL, init?: RequestInit) => Promise<Response>) {
  const fetchMock = vi.fn(handler);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("sendSlackMessage", () => {
  it("returns false and logs (no fetch) when SLACK_WEBHOOK_URL is unset", async () => {
    vi.stubEnv("SLACK_WEBHOOK_URL", "");
    const fetchMock = mockFetch(async () => new Response("ok", { status: 200 }));
    const errSpy = vi.spyOn(console, "error");

    const ok = await sendSlackMessage("hello");

    expect(ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(errSpy).toHaveBeenCalled();
  });

  it("POSTs the text as JSON to the webhook and returns true on 2xx", async () => {
    vi.stubEnv("SLACK_WEBHOOK_URL", "https://hooks.slack.test/abc");
    let sentUrl = "";
    let sentBody: unknown = null;
    const fetchMock = mockFetch(async (input, init) => {
      sentUrl = typeof input === "string" ? input : input.toString();
      sentBody = JSON.parse(String(init?.body));
      return new Response("ok", { status: 200 });
    });

    const ok = await sendSlackMessage("新しいフィードバック");

    expect(ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(sentUrl).toBe("https://hooks.slack.test/abc");
    expect(sentBody).toEqual({ text: "新しいフィードバック" });
  });

  it("returns false on a non-2xx response", async () => {
    vi.stubEnv("SLACK_WEBHOOK_URL", "https://hooks.slack.test/abc");
    mockFetch(async () => new Response("server error", { status: 500 }));
    expect(await sendSlackMessage("x")).toBe(false);
  });

  it("never throws — a thrown fetch (network/timeout) resolves to false", async () => {
    vi.stubEnv("SLACK_WEBHOOK_URL", "https://hooks.slack.test/abc");
    mockFetch(async () => {
      throw new Error("aborted");
    });
    await expect(sendSlackMessage("x")).resolves.toBe(false);
  });

  describe("plain_text", () => {
    const options = { format: "plain_text", summary: "問い合わせを受け付けました" } as const;

    it.each([
      ["あ".repeat(2995), "&", "&amp;"],
      ["あ".repeat(2996), "&", "&amp;"],
      ["あ".repeat(2999), "😀", "😀"],
      ["あ".repeat(2997), "👩‍💻", "👩‍💻"],
      ["あ".repeat(2999), "\r\n", "\r\n"],
    ])("preserves a complete character at the block boundary (#%#)", async (prefix, symbol, encoded) => {
      vi.stubEnv("SLACK_WEBHOOK_URL", "https://hooks.slack.test/abc");
      const fetchMock = mockFetch(async () => new Response("ok"));
      const suffix = "<>&lt;\n終";
      const tail = "&lt;&gt;&amp;lt;\n終";
      const parts = prefix.length + encoded.length === 3000
        ? [prefix + encoded, tail]
        : [prefix, encoded + tail];

      expect(await sendSlackMessage(prefix + symbol + suffix, options)).toBe(true);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({
        text: options.summary,
        unfurl_links: false,
        unfurl_media: false,
        blocks: parts.map((text) => ({ type: "section", text: { type: "plain_text", emoji: false, text } })),
      });
    });

    it("returns false on failure without logging the body", async () => {
      const fetchMock = mockFetch(async () => new Response("no", { status: 500 }));
      vi.stubEnv("SLACK_WEBHOOK_URL", "");
      const body = "テスト用の本文";
      await expect(sendSlackMessage(body, options)).resolves.toBe(false);
      expect(fetchMock).not.toHaveBeenCalled();
      vi.stubEnv("SLACK_WEBHOOK_URL", "https://hooks.slack.test/abc");
      await expect(sendSlackMessage(body, options)).resolves.toBe(false);
      fetchMock.mockRejectedValueOnce(new Error(body));
      await expect(sendSlackMessage(body, options)).resolves.toBe(false);
      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain(body);
    });
  });
});
