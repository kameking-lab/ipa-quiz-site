import { test, expect, type APIRequestContext } from "./helpers/fixtures";

async function pickQuestionUrl(request: APIRequestContext): Promise<string> {
  const xml = await (await request.get("/sitemap/questions/ip-1.xml")).text();
  const locs = [...xml.matchAll(/<loc>([^<]+\/q\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.length).toBeGreaterThan(0);
  const recent = locs.find((url) => /\/q\/[^/]+\/(202[4-9]|20[3-9]\d)-/.test(url));
  return new URL(recent ?? locs[0]).pathname;
}

const cases = [
  { kind: "sitemap question", path: pickQuestionUrl },
  { kind: "single-choice question", path: async () => "/q/ap/2023-spring/am/q1" },
  { kind: "multi-select question", path: async () => "/q/ahaki-anma/2024-annual/am/q52" },
  { kind: "image-based question", path: async () => "/q/unko-kanrisha-ryokaku/2024-cbt/gakka/q1" },
];

test.describe("question structured-data semantics", () => {
  for (const { kind, path } of cases) {
    test(`SSR publishes the breadcrumb trail for a ${kind}`, async ({ request }) => {
      const pathname = await path(request);
      const response = await request.get(pathname);
      expect(response.status()).toBe(200);
      const html = await response.text();
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
        .map(([, raw]) => JSON.parse(raw) as { "@graph"?: Array<Record<string, unknown>> });
      const graph = schemas.find(schema => schema["@graph"]?.some(node => node["@type"] === "BreadcrumbList"));
      const trail = graph?.["@graph"]?.find(node => node["@type"] === "BreadcrumbList");
      expect(trail).toMatchObject({
        itemListElement: expect.arrayContaining([
          expect.objectContaining({ position: 1, name: "ホーム", item: "https://www.kakomon-ai.jp/" }),
          expect.objectContaining({ position: 4, item: `https://www.kakomon-ai.jp${pathname}` }),
        ]),
      });
      expect(JSON.stringify(schemas)).not.toMatch(/QAPage|acceptedAnswer|suggestedAnswer/);
    });
  }
});
