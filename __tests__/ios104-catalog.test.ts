import { afterEach, describe, expect, it, vi } from "vitest";
import bundled from "@/data/mobile/listening-audio.json";

vi.mock("server-only", () => ({}));
import { mobileListeningCatalog } from "@/mobile/server/study-features";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("bundled listening catalog", () => {
  it("is valid and served when no KV override exists", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    vi.stubEnv("KV_REST_API_TOKEN", "");
    const episodes = await mobileListeningCatalog();
    expect(episodes).toHaveLength(bundled.length);
    expect(episodes.every(row => new URL(row.sample).hostname.endsWith(".public.blob.vercel-storage.com"))).toBe(true);
  });

  it("lets an empty KV value take every episode offline without a deploy", async () => {
    vi.stubEnv("KV_REST_API_URL", "https://kv.test");
    vi.stubEnv("KV_REST_API_TOKEN", "test");
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ result: "[]" })));
    expect(await mobileListeningCatalog()).toEqual([]);
  });
});
