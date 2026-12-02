import { test, expect, type APIRequestContext } from "./helpers/fixtures";

async function pickQuestionUrl(request: APIRequestContext): Promise<string> {
  const response = await request.get("/sitemap/questions/ip-1.xml");
  expect(response.status()).toBe(200);
  const xml = await response.text();
  const loc = /<loc>([^<]+\/q\/ip\/[^<]+)<\/loc>/.exec(xml)?.[1];
  expect(loc).toBeTruthy();
  return new URL(loc!).pathname;
}

interface BreadcrumbItem {
  "@type": string;
  position: number;
  name: string;
  item: string;
}

async function checkQuestionGraph(request: APIRequestContext, path: string) {
  const response = await request.get(path, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  const html = await response.text();
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(([, raw]) => JSON.parse(raw)["@graph"] ?? []);
  const breadcrumbs = graphs.find(node => node["@type"] === "BreadcrumbList");
  const items: BreadcrumbItem[] = breadcrumbs?.itemListElement ?? [];
  const [, , exam, edition] = path.split("/");
  expect(items.map(item => new URL(item.item).pathname)).toEqual(["/", "/" + exam, "/" + exam + "/" + edition, path]);
  items.forEach((item, index) => {
    expect(item["@type"]).toBe("ListItem");
    expect(item.position).toBe(index + 1);
    expect(item.name.trim()).toBeTruthy();
  });
  expect(JSON.stringify(graphs)).not.toMatch(/"acceptedAnswer"|"suggestedAnswer"|"@type":"(?:Quiz|QAPage|Question)"/);
}

test("the first IT passport sitemap entry publishes its breadcrumb in the initial HTML", async ({ request }) => {
  await checkQuestionGraph(request, await pickQuestionUrl(request));
});

for (const path of [
  "/q/ap/2023-spring/am/q1",
  "/q/ahaki-anma/2024-annual/am/q52",
  "/q/unko-kanrisha-ryokaku/2024-cbt/gakka/q1",
]) {
  test(`question breadcrumbs preserve the requested exam and edition at ${path}`, async ({ request }) => {
    await checkQuestionGraph(request, path);
  });
}
