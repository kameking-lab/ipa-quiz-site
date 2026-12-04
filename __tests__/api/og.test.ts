// @vitest-environment node
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import sharp from "sharp";
import { DEFAULT_OG_PATH } from "@/lib/seo/og-image";

vi.mock("node:fs/promises", { spy: true });

const defaultPng = readFileSync("public" + DEFAULT_OG_PATH);

beforeEach(() => {
  vi.resetModules();
  vi.mocked(readFile).mockClear();
  const fetch = globalThis.fetch;
  vi.stubGlobal("fetch", vi.fn(async (...args: Parameters<typeof fetch>) => {
    if (String(args[0]).startsWith("data:")) return fetch(...args);
    throw new Error("The OG renderer requested a remote asset");
  }));
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const request = new Request("http://localhost/api/og?" + new URLSearchParams({
  type: "topic", title: "調理師 食品衛生学 √ ⁻ ℃ ○ ∩ ⁺", count: "625",
}));

it("renders Japanese and scientific symbols with local fonts and a long cache", async () => {
  const { GET } = await import("@/app/api/og/route");
  const response = await GET(request);
  const png = Buffer.from(await response.arrayBuffer());
  expect(response.status).toBe(200);
  expect(response.headers.get("Content-Type")).toBe("image/png");
  expect(response.headers.get("Cache-Control")).toContain("immutable");
  expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  expect(png.equals(defaultPng)).toBe(false);
  expect(response.headers.get("Cache-Control")).toContain("s-maxage=31536000");
  expect(vi.mocked(globalThis.fetch).mock.calls.filter(([url]) => !String(url).startsWith("data:"))).toEqual([]);
});

it("paints the qualification's WebP artwork into the achievement PNG", async () => {
  const art = await sharp({ create: { width: 80, height: 100, channels: 3, background: "#d01070" } })
    .webp({ lossless: true }).toBuffer();
  const originalReadFile = (await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises")).readFile;
  vi.mocked(readFile).mockImplementation((path, ...options) =>
    String(path).endsWith("ip-study.webp") ? Promise.resolve(art) : originalReadFile(path, ...options));
  const { GET } = await import("@/app/api/og/route");
  const response = await GET(new Request("http://localhost/api/og?type=study-card&exam=ip&card=streak&mastered=120&total=233&streak=7"));
  expect(response.status).toBe(200);
  const rgb = await sharp(Buffer.from(await response.arrayBuffer())).extract({ left: 950, top: 315, width: 1, height: 1 })
    .removeAlpha().raw().toBuffer();
  expect([...rgb]).toEqual([208, 16, 112]);
  expect(readFile).toHaveBeenCalledWith(expect.stringMatching(/ip-study\.webp$/));
});

it.each(["unreadable", "unsupported"] as const)("returns a cacheable default PNG when the font is %s", async (mode) => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  if (mode === "unreadable") {
    vi.mocked(readFile).mockRejectedValueOnce(new Error("missing font"));
  } else {
    vi.mocked(readFile).mockResolvedValueOnce(readFileSync("public/fonts/noto-serif-jp-display.woff2"));
  }
  const { GET } = await import("@/app/api/og/route");
  const response = await GET(request);
  expect(response.status).toBe(200);
  expect(response.headers.get("Content-Type")).toBe("image/png");
  expect(response.headers.get("Cache-Control")).toBe("public, no-transform, max-age=300, s-maxage=3600");
  expect(Buffer.from(await response.arrayBuffer()).equals(defaultPng)).toBe(true);
  expect(error).toHaveBeenCalledOnce();
});

it("uses the static, compact default card without loading fonts for an unsupported title", async () => {
  const { GET } = await import("@/app/api/og/route");
  const response = await GET(new Request("http://localhost/api/og?" + new URLSearchParams({ title: "🧪" })));
  expect(Buffer.from(await response.arrayBuffer())).toEqual(defaultPng);
  expect(defaultPng.length).toBeLessThanOrEqual(300_000);
  expect(readFile).toHaveBeenCalledTimes(1);
});
