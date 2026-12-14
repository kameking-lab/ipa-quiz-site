import { afterEach, describe, it, expect, beforeEach, vi } from "vitest";

/**
 * 問い合わせ・補足は応答前に配信を確認する。
 * 既存feedbackだけは after() のベストエフォート通知を維持する。
 */

const hoisted = vi.hoisted(() => ({
  afterCallbacks: [] as Array<() => unknown>,
  afterThrows: false,
}));

vi.mock("next/server", async () => {
  const actual = await vi.importActual<typeof import("next/server")>("next/server");
  return {
    ...actual,
    after: (cb: () => unknown) => {
      if (hoisted.afterThrows) {
        throw new Error("`after` was called outside a request scope.");
      }
      hoisted.afterCallbacks.push(cb);
    },
  };
});

const { POST } = await import("@/app/api/contact/route");

const webhook = "https://hooks.slack.test/support";
const slackCalls: string[] = [];

function slackText() {
  expect(slackCalls).toHaveLength(1);
  const message = JSON.parse(slackCalls[0]) as { blocks: { text: { text: string } }[] };
  expect(message).toMatchObject({
    text: "問い合わせを受け付けました",
    unfurl_links: false,
    unfurl_media: false,
  });
  expect(message.blocks.length).toBeGreaterThan(0);
  expect(message.blocks.length).toBeLessThanOrEqual(50);
  return message.blocks.map((block) => {
    expect(block).toMatchObject({ type: "section", text: { type: "plain_text", emoji: false } });
    const part = block.text.text;
    expect(part.length).toBeGreaterThan(0);
    expect(part.length).toBeLessThanOrEqual(3000);
    expect(part).not.toMatch(/[<>]|&(?!(?:amp|lt|gt);)|[\uD800-\uDFFF]/u);
    // Slack decodes these entities once per block.
    return part.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
  }).join("");
}

let ipCounter = 0;
function req(body: unknown): Request {
  ipCounter += 1;
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": `172.30.0.${ipCounter}`,
    },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.stubEnv("KV_REST_API_URL", "");
  vi.stubEnv("KV_REST_API_TOKEN", "");
  vi.stubEnv("TURNSTILE_SECRET_KEY", "");
  vi.stubEnv("RESEND_API_KEY", "");
  vi.stubEnv("SLACK_WEBHOOK_URL", webhook);
  vi.stubGlobal("fetch", vi.fn(async (url: RequestInfo | URL, init?: RequestInit) => {
    if (url === webhook) slackCalls.push(String(init?.body));
    return new Response("ok");
  }));
  hoisted.afterCallbacks = [];
  slackCalls.length = 0;
  hoisted.afterThrows = false;
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("POST /api/contact — 配信確認と既存feedbackの非同期通知", () => {
  const symbols = "<例> & &lt; *記号* 👩‍💻";
  const questionId = "test-q1";
  const sample = "sample@example.test";
  const displayNumber = `${symbols} ${sample}`;

  it.each([
    {
      kind: "contact", max: 4000,
      fields: { category: "question", name: symbols, email: sample },
      lines: ["種別: question", `お名前: ${symbols} / メール: ${sample}`],
    },
    {
      kind: "feedback", max: 1500,
      fields: { choice: symbols, source: symbols },
      lines: [`選択: ${symbols} / ${symbols}`],
    },
    {
      kind: "question-comment", max: 1500,
      fields: { questionId: symbols },
      lines: [`問題: ${symbols}`],
    },
    {
      kind: "question-rating", max: 800,
      fields: {
        questionId, rating: "report",
        context: {
          version: 1,
          question: { id: questionId, exam: "ap", year: 2025, season: "h", session: "am", number: 1, part: null, displayNumber },
          explanation: { revision: null, lastUpdated: null },
        },
      },
      lines: [
        `問題: ${questionId} / 評価: report`,
        "添付情報（利用者報告・正規版の保証ではありません）",
        `問題ID: ${questionId}`,
        `問題番号: ap / 2025 / h / am / ${symbols} [削除済み]`,
        "解説版: 版番号は未記録",
        "解説の最終更新日: 未記録",
        "表示解説内容ID（正式版番号とは別）: 未取得",
      ],
    },
  ])("$kind の最大長の本文と各項目を保持する", async ({ kind, max, fields, lines }) => {
    const body = `${symbols}\n${sample}\n`.padEnd(max - 2, "&") + "😀";
    const res = await POST(req({ kind, ...fields, [kind === "contact" ? "body" : "comment"]: body }));
    expect(res.status).toBe(200);
    const result = await res.json();
    if (kind === "feedback") {
      expect(result).toEqual({ ok: true });
      expect(slackCalls).toHaveLength(0);
      expect(hoisted.afterCallbacks).toHaveLength(1);
      await expect(hoisted.afterCallbacks[0]()).resolves.toBe(true);
    } else {
      expect(result).toMatchObject({ ok: true, delivery: "delivered", receiptId: expect.stringMatching(/^KG-/) });
      expect(hoisted.afterCallbacks).toHaveLength(0);
    }

    const [receipt, head, ...content] = slackText().split("\n");
    expect(receipt).toMatch(/^受付番号: KG-[a-f0-9-]{36}$/);
    if (kind !== "feedback") expect(receipt).toBe(`受付番号: ${result.receiptId}`);
    expect(head).toMatch(new RegExp(`^\\[過去問AI\\] ${kind} 受信 \\(ip-[a-z0-9]+\\)$`));
    const expectedBody = kind === "contact" ? body : body.replace(sample, "[削除済み]");
    expect(content.join("\n")).toBe([...lines, expectedBody].join("\n"));
  });

  it("次の資格の問い合わせをサイト名つきで通知し、本文・メールをログへ残さない", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    try {
      const res = await POST(req({ kind: "contact", category: "tsugino", body: "日程の訂正をお願いします", email: "reply@example.test" }));
      expect(res.status).toBe(200);
      expect(slackCalls).toHaveLength(1);
      expect(hoisted.afterCallbacks).toHaveLength(0);
      expect(await res.json()).toMatchObject({ ok: true, delivery: "delivered", receiptId: expect.stringMatching(/^KG-/) });
      const text = slackText();
      expect(text).toContain("[次の資格] contact 受信");
      expect(text).toContain("種別: tsugino");
      expect(text).toContain("reply@example.test");
      expect(JSON.stringify(log.mock.calls)).not.toContain("日程の訂正");
      expect(JSON.stringify(log.mock.calls)).not.toContain("reply@example.test");
    } finally {
      log.mockRestore();
    }
  });

  it("通常の問い合わせは従来どおり過去問AIとして通知し、返信先なしでも受け付ける", async () => {
    const res = await POST(req({ kind: "contact", category: "question", body: "使い方を教えてください" }));
    expect(res.status).toBe(200);
    expect(hoisted.afterCallbacks).toHaveLength(0);
    expect(await res.json()).toMatchObject({ ok: true, delivery: "delivered" });
    const text = slackText();
    expect(text).toContain("[過去問AI] contact 受信");
    expect(text).toContain("メール: (未記入)");
  });

  it("次の資格でも必須本文・種別の検証を維持する", async () => {
    for (const payload of [
      { kind: "contact", category: "tsugino" },
      { kind: "contact", category: "tsugino", body: "" },
      { kind: "contact", category: "tsugino", body: "x".repeat(4001) },
      { kind: "contact", category: "untrusted", body: "問い合わせ" },
    ]) expect((await POST(req(payload))).status).toBe(400);
    expect(hoisted.afterCallbacks).toHaveLength(0);
  });

  it("次の資格でもTurnstile有効時はトークンなしで拒否する", async () => {
    process.env.TURNSTILE_SECRET_KEY = "test-secret-only";
    try {
      const res = await POST(req({ kind: "contact", category: "tsugino", body: "掲載情報の訂正" }));
      expect(res.status).toBe(403);
      expect(hoisted.afterCallbacks).toHaveLength(0);
    } finally {
      delete process.env.TURNSTILE_SECRET_KEY;
    }
  });

  it("レスポンスを返す時点では Slack を叩いていない（送信レイテンシを乗せない）", async () => {
    const res = await POST(req({ kind: "feedback", choice: "役に立った", comment: "よい" }));
    expect(res.status).toBe(200);
    // ここで既に叩かれていたら void / await のどちらかに戻っている
    expect(slackCalls).toHaveLength(0);
    expect(hoisted.afterCallbacks).toHaveLength(1);
  });

  it("補足は応答前に運営への配信を確認する", async () => {
    const res = await POST(req({ kind: "question-comment", questionId: "ap-2024h-am-q1", comment: "誤植" }));
    expect(hoisted.afterCallbacks).toHaveLength(0);
    expect(slackCalls).toHaveLength(1);
    expect(slackText()).toContain("ap-2024h-am-q1");
    expect(await res.json()).toMatchObject({ ok: true, delivery: "delivered", receiptId: expect.stringMatching(/^KG-/) });
  });

  it("Slack が失敗しても問い合わせは受理済み（fail-open）", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response("no", { status: 500 }));
    const res = await POST(req({ kind: "feedback", choice: "分かりにくい" }));
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
    await expect(hoisted.afterCallbacks[0]()).resolves.toBe(false);
  });

  it("after() が使えない文脈でも 500 にせず通知を試みる（fail-open）", async () => {
    // after() はリクエストスコープ外で throw する。通知の都合で利用者の
    // 問い合わせが失われてはいけない。
    hoisted.afterThrows = true;
    const res = await POST(req({ kind: "feedback", choice: "役に立った" }));
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
    // 素の void へ落として通知自体は試みている
    expect(slackCalls).toHaveLength(1);
    expect(slackText()).toContain("選択: 役に立った");
  });
});
