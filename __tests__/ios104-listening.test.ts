import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  flags: vi.fn(),
  catalog: vi.fn(),
  session: vi.fn(),
  access: vi.fn(),
  issue: vi.fn(),
  sign: vi.fn(),
}));
vi.mock("@/mobile/server/study-features", () => ({
  mobileStudyFlags: mocks.flags,
  mobileListeningCatalog: mocks.catalog,
}));
vi.mock("@/lib/billing/runtime", () => ({
  json: (value: unknown, status = 200) => Response.json(value, { status, headers: { "Cache-Control": "private, no-store" } }),
  billingFailure: () => Response.json({ error: "invalid_origin" }, { status: 403 }),
  optionalBillingSession: mocks.session,
  sameOrigin: (request: Request) => {
    if (request.headers.get("origin") !== "https://www.kakomon-ai.jp") throw new Error("invalid_origin");
  },
}));
vi.mock("@/mobile/server/entitlement", () => ({ mobileEntitlement: mocks.access }));
vi.mock("@vercel/blob", () => ({ issueSignedToken: mocks.issue, presignUrl: mocks.sign }));

import { GET, POST } from "@/app/api/mobile/listening/route";
import { GET as GET_FLAGS } from "@/app/api/mobile/study-features/route";

const base = "https://www.kakomon-ai.jp";
const trial = "https://samples.public.blob.vercel-storage.com/ios-audio/demo.sample.m4a";
const full = "https://episodes.private.blob.vercel-storage.com/ios-audio/demo.full.m4a";
const episode = { id: "demo", exam: "fp2", duration: 1000, sample: trial, chapters: Array.from({ length: 11 }, () => ({ start: 5 })) };
const post = (origin = base, query = "id=demo") =>
  POST(new Request(`${base}/api/mobile/listening?${query}`, { method: "POST", headers: { origin } }));

beforeEach(() => {
  vi.resetAllMocks();
  mocks.flags.mockResolvedValue({ listening: true });
  mocks.catalog.mockResolvedValue([episode]);
  mocks.session.mockResolvedValue(null);
  mocks.access.mockResolvedValue({ entitled: false });
  mocks.sign.mockResolvedValue({ presignedUrl: full });
});

describe("iOS listening routes", () => {
  it("returns the public catalog for the requested qualification", async () => {
    const response = await GET(new Request(`${base}/api/mobile/listening?exam=fp2`));
    expect(await response.json()).toEqual({ episodes: [episode] });
    expect(mocks.issue).not.toHaveBeenCalled();
  });

  it("serves only the separately encoded sample to an anonymous listener", async () => {
    const response = await post();
    expect(await response.json()).toEqual({ url: trial, full: false });
    expect(mocks.issue).not.toHaveBeenCalled();
  });

  it("plays an episode with at most ten questions even if account lookup is interrupted", async () => {
    mocks.catalog.mockResolvedValueOnce([{ ...episode, chapters: episode.chapters.slice(0, 10) }]);
    mocks.session.mockRejectedValueOnce(new Error("auth offline"));
    expect(await (await post()).json()).toEqual({ url: trial, full: false });
    expect(mocks.session).not.toHaveBeenCalled();
  });

  it("issues a scoped and expiring full-episode URL after fresh membership verification", async () => {
    const expiry = Date.now() + 600_000;
    mocks.session.mockResolvedValue({ user: { id: "test-member" }, mobileSession: true });
    mocks.access.mockResolvedValue({ entitled: true, expiresAt: new Date(expiry).toISOString() });
    mocks.issue.mockResolvedValue({ delegationToken: "test", clientSigningToken: "test" });
    const response = await post();
    expect(mocks.access).toHaveBeenCalledWith("test-member", true, "app");
    expect(mocks.issue).toHaveBeenCalledWith(expect.objectContaining({
      pathname: "ios-audio/demo.full.m4a", operations: ["get"], validUntil: expiry,
    }));
    expect(await response.json()).toEqual({ url: full, full: true });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("issues no full URL when the session fails, the feature is off, or membership has expired", async () => {
    mocks.session.mockRejectedValueOnce(new Error("auth offline"));
    expect((await post()).status).toBe(503);
    mocks.flags.mockResolvedValueOnce({ listening: false });
    expect((await post()).status).toBe(503);
    mocks.access.mockResolvedValueOnce({ entitled: true, expiresAt: new Date(Date.now() - 1000).toISOString() });
    expect(await (await post()).json()).toEqual({ url: trial, full: false });
    expect(mocks.issue).not.toHaveBeenCalled();
  });

  it("rejects untrusted origins and IDs outside the catalog", async () => {
    expect((await post("https://example.test")).status).toBe(403);
    expect((await post(base, "id=other")).status).toBe(404);
    expect((await post(base, "id=../other")).status).toBe(400);
    expect(mocks.issue).not.toHaveBeenCalled();
  });
});

it("holds interstitial delivery until there is an audio catalog", async () => {
  mocks.flags.mockResolvedValue({ listening: true, interstitial: true, reminder: true });
  mocks.catalog.mockResolvedValueOnce([]);
  const request = () => new Request(`${base}/api/mobile/study-features?for=interstitial`);
  expect(await (await GET_FLAGS(request())).json()).toEqual({ listening: true, interstitial: false, reminder: true });
  expect(await (await GET_FLAGS(request())).json()).toEqual({ listening: true, interstitial: true, reminder: true });
});
