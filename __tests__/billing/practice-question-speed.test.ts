// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BillingError, DailyLimitError } from "@/lib/billing/domain";

const m = vi.hoisted(() => ({
  enabled: true, strict: false, quota: true, user: null as string | null,
  guest: "browser" as string | null, question: true,
  auth: vi.fn(), identity: vi.fn(), membership: vi.fn(), grant: vi.fn(), claim: vi.fn(),
  guestGrant: vi.fn(), guestClaim: vi.fn(), bonus: vi.fn(), record: vi.fn(),
  after: vi.fn<(callback: () => Promise<void>) => void>(), captureMetrics: vi.fn(), recordLimit: vi.fn(),
}));
vi.mock("next/server", () => ({ after: m.after }));
vi.mock("@/lib/admin/metrics/executive-kv", () => ({
  capturesExecutiveMetrics: m.captureMetrics, recordGuestPracticeLimit: m.recordLimit,
}));
vi.mock("@/lib/questions/pool-server", () => ({ findQuestionById: async (id: string) => m.question ? { id, answer: "a" } : undefined }));
vi.mock("@/lib/questions/filter", () => ({ isPracticeReadyQuestion: () => true, shuffleChoices: (q: unknown) => q }));
vi.mock("@/lib/exam-library-papers", () => ({ loadExamPaper: () => [{ id: "q1", correctChoice: 1 }] }));
vi.mock("@/mobile/server/paper-review", () => ({ paperReviewProof: () => "proof" }));
vi.mock("@/lib/billing/config", () => ({ billingConfig: () => ({ mode: "mock", freeDaily: 10 }), gateReady: () => m.enabled }));
vi.mock("@/lib/billing/subscription/config", () => ({ monthlySelected: () => false }));
vi.mock("@/lib/billing/content-policy", () => ({ strictContentGateEnabled: () => m.strict }));
vi.mock("@/lib/ai/access-config", () => ({ aiQuotaEnabled: () => m.quota }));
vi.mock("@/lib/billing/runtime", () => ({
  optionalBillingSession: m.auth, optionalBillingIdentity: m.identity, sameOrigin: () => {},
  json: (value: unknown, status = 200) => Response.json(value, { status }),
}));
vi.mock("@/lib/billing/study-membership", () => ({ studyMembership: m.membership }));
vi.mock("@/lib/billing/guest-practice", () => ({
  readGuestCookie: () => m.guest, guestCookie: () => "signed", cookieHeader: () => "practice_guest=signed; HttpOnly",
  guestRealm: () => "test", resetAt: () => "2026-12-01T15:00:00.000Z",
  guestGrant: m.guestGrant, guestClaim: m.guestClaim,
}));
vi.mock("@/lib/feedback/unlock-runtime", () => ({
  readFeedbackBrowser: () => "feedback", feedbackBrowserHeader: () => "feedback_browser=renewed; HttpOnly",
  unlockIdentity: () => ({ account: m.user }), feedbackStore: () => ({ claim: m.claim, grant: m.bonus }),
}));
vi.mock("@/lib/billing/conversion", () => ({ recordConversion: m.record, conversionChannel: () => "web" }));
import { practiceQuestion } from "@/lib/billing/practice-question";

const access = { kind: "unavailable", remaining: null, freeDaily: 10, resetAt: "2026-12-01T15:00:00.000Z", retryAfter: null };
const request = (paper = false) => new Request("https://example.test/api/billing/question", {
  method: "POST", body: JSON.stringify({ id: "q1" }), ...(paper ? { headers: { "X-Kakomon-Paper": "paper" } } : {}),
});
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>(finish => { resolve = finish; });
  return { promise, resolve };
}
beforeEach(() => {
  vi.resetAllMocks(); vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "false");
  vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-01T03:00:00Z"));
  m.enabled = true; m.strict = false; m.quota = true; m.user = null; m.guest = "browser"; m.question = true;
  m.auth.mockImplementation(async () => m.user ? { user: { id: m.user } } : null);
  m.identity.mockImplementation(async () => m.user);
  m.membership.mockResolvedValue({ source: "free", service: { grant: m.grant } });
  m.grant.mockResolvedValue({ kind: "trial", remaining: 9 });
  m.guestGrant.mockResolvedValue({ status: "ok", used: 1 }); m.guestClaim.mockResolvedValue([]);
  m.claim.mockResolvedValue(null); m.bonus.mockResolvedValue(null); m.record.mockResolvedValue(false);
});
afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

// These exact status/body/header expectations also run against the pre-change
// implementation. Only scheduling and duplicate reads may differ.
describe("response contract", () => {
  const cases = [
    { name: "gate off", setup: () => { m.enabled = false; }, status: 200, kind: "free", remaining: null },
    { name: "first guest handshake", setup: () => { m.guest = null; }, status: 428, kind: "guest", remaining: 10, error: "guest_cookie_required" },
    { name: "guest grant", setup: () => {}, status: 200, kind: "guest", remaining: 9 },
    { name: "tenth or reopened guest question", setup: () => { m.guestGrant.mockResolvedValue({ status: "ok", used: 10 }); }, status: 200, kind: "guest", remaining: 0 },
    { name: "guest daily limit", setup: () => { m.guestGrant.mockResolvedValue({ status: "limit", used: 10, ids: ["old"] }); }, status: 429, kind: "guest", remaining: 0, error: "daily_limit" },
    { name: "guest rate limit", setup: () => { m.guestGrant.mockResolvedValue({ status: "rate", retry: 25 }); }, status: 429, kind: "guest", remaining: null, error: "guest_rate_limited", retryAfter: 25 },
    { name: "claimed guest", setup: () => { m.guestGrant.mockResolvedValue({ status: "claimed" }); }, status: 401, kind: "guest", remaining: null, error: "sign_in_required" },
    { name: "auth failure", setup: () => { m.auth.mockRejectedValue(Error("auth")); }, status: 503, kind: "unavailable", remaining: null, error: "billing_unavailable" },
    { name: "strict signed out", setup: () => { m.strict = true; }, status: 401, kind: "unavailable", remaining: null, error: "sign_in_required" },
    { name: "signed-in free", setup: () => { m.user = "member"; }, status: 200, kind: "trial", remaining: 9 },
    { name: "signed-in daily limit", setup: () => { m.user = "member"; m.grant.mockRejectedValue(new DailyLimitError(["old"])); }, status: 429, kind: "trial", remaining: 0, error: "daily_limit" },
    { name: "paid web", setup: () => { m.user = "member"; m.membership.mockResolvedValue({ source: "web" }); }, status: 200, kind: "pass", remaining: null },
    { name: "paid app", setup: () => { m.user = "member"; m.membership.mockResolvedValue({ source: "app-store" }); }, status: 200, kind: "pass", remaining: null },
    { name: "membership failure", setup: () => { m.user = "member"; m.membership.mockRejectedValue(new BillingError("membership_check_pending", 503)); }, status: 503, kind: "unavailable", remaining: null, error: "membership_check_pending" },
  ];
  it.each(cases)("$name", async ({ setup, status, kind, remaining, error, ...extra }) => {
    setup();
    const response = await practiceQuestion(request());
    expect(response.status).toBe(status);
    const expectedAccess = { ...access, kind, remaining, retryAfter: extra.retryAfter ?? null };
    expect(await response.json()).toEqual(error ? { error, access: expectedAccess } : { question: { id: "q1", answer: "a" }, access: expectedAccess });
    expect(response.headers.get("retry-after")).toBe(extra.retryAfter ? String(extra.retryAfter) : null);
    expect(response.headers.get("set-cookie")).toBe(status === 428 ? "practice_guest=signed; HttpOnly" : null);
  });
  it("keeps feedback failure independent of ordinary free access", async () => {
    m.user = "member"; vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "true"); m.claim.mockRejectedValue(Error("claim"));
    const response = await practiceQuestion(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ question: { id: "q1", answer: "a" }, access: { ...access, kind: "trial", remaining: 9 } });
    expect(response.headers.get("set-cookie")).toBe("feedback_browser=renewed; HttpOnly");
  });
  it("awaits conversion recording and preserves retry IDs after a denial", async () => {
    const record = deferred<boolean>(); m.record.mockReturnValue(record.promise);
    m.guestGrant.mockResolvedValue({ status: "limit", used: 10, ids: ["old"] });
    const retry = new Set<string>(); let finished = false;
    const response = practiceQuestion(request(), retry).then(value => { finished = true; return value; });
    await vi.waitFor(() => expect(m.record).toHaveBeenCalledTimes(1));
    expect(finished).toBe(false); record.resolve(true);
    expect((await response).status).toBe(429); expect([...retry]).toEqual(["old"]);
  });
  it("records only the shared bucket when a fresh cookie is denied, and both on a tenth cookie grant", async () => {
    m.captureMetrics.mockReturnValue(true);
    m.guestGrant.mockResolvedValueOnce({ status: "limit", used: 10, cookieUsed: 0, deviceUsed: 10, deviceKey: "bucket" });
    expect((await practiceQuestion(request())).status).toBe(429);
    expect(m.recordLimit).not.toHaveBeenCalled();
    await m.after.mock.calls[0][0]();
    expect(m.recordLimit).toHaveBeenLastCalledWith(null, "bucket", Date.now());

    m.guestGrant.mockResolvedValueOnce({ status: "ok", used: 10, cookieUsed: 10, deviceUsed: 10, deviceKey: "bucket" });
    expect((await practiceQuestion(request())).status).toBe(200);
    await m.after.mock.calls[1][0]();
    expect(m.recordLimit).toHaveBeenLastCalledWith("browser", "bucket", Date.now());
  });
});

describe("parallel scheduling", () => {
  it("starts membership before feedback completes, but grants only after both", async () => {
    m.user = "member"; vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "true");
    const claim = deferred<null>(); m.claim.mockReturnValue(claim.promise);
    const response = practiceQuestion(request());
    await vi.waitFor(() => expect(m.claim).toHaveBeenCalledTimes(1));
    expect(m.membership).toHaveBeenCalledExactlyOnceWith("member", true, "web");
    expect(m.grant).not.toHaveBeenCalled();
    claim.resolve(null); expect((await response).status).toBe(200);
    expect(m.grant).toHaveBeenCalledExactlyOnceWith("member", "q1", [], true, "2026-12-01");
  });
  it("drains feedback even when membership fails", async () => {
    m.user = "member"; vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "true");
    const claim = deferred<null>(); m.claim.mockReturnValue(claim.promise); m.membership.mockRejectedValue(Error("DB"));
    let finished = false;
    const response = practiceQuestion(request()).then(value => { finished = true; return value; });
    await vi.waitFor(() => expect(m.membership).toHaveBeenCalledTimes(1));
    expect(finished).toBe(false); claim.resolve(null);
    expect((await response).status).toBe(503); expect(m.grant).not.toHaveBeenCalled();
  });
  it("uses the same authenticated owner for a paper review proof", async () => {
    m.user = "member";
    const response = await practiceQuestion(request(true));
    expect(await response.json()).toEqual({ question: { id: "q1", correctChoice: 1, reviewProof: "proof" }, access: { ...access, kind: "trial", remaining: 9 } });
    expect(m.auth).toHaveBeenCalledTimes(1); expect(m.identity).not.toHaveBeenCalled();
  });
});
