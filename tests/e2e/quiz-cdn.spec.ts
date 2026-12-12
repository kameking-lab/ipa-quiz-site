import { gunzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { test, expect } from "./helpers/fixtures";

const annual = "/quiz?mode=year&exam=ap&year=2023&season=spring&session=am&order=1";
const indexPath = (pathname: string) => pathname.startsWith("/assets/quiz/pools/");

test("the build prerenders the quiz document and the indexes used by browsers", async ({ request }) => {
  const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
  expect(manifest.routes["/quiz"]?.initialRevalidateSeconds).toBe(false);
  const apIndex = Object.keys(manifest.routes).find(path => indexPath(path) && path.endsWith("/ap"));
  expect(apIndex).toBeDefined();
  expect(manifest.routes[apIndex!].initialRevalidateSeconds).toBe(false);
  expect(manifest.routes[apIndex! + ".gz"].initialRevalidateSeconds).toBe(false);
  const [annualPage, filteredPage, index, packed] = await Promise.all([
    request.get(annual),
    request.get("/quiz?mode=topic&exam=ip&calc=1"),
    request.get(apIndex!),
    request.get(apIndex! + ".gz"),
  ]);
  expect(annualPage.ok() && filteredPage.ok() && index.ok() && packed.ok()).toBe(true);
  expect(await annualPage.text()).toBe(await filteredPage.text());
  expect(index.headers()["set-cookie"]).toBeUndefined();
  const data = await index.json();
  expect(packed.headers()["content-type"]).toContain("application/gzip");
  const compressed = await packed.body();
  expect(compressed.length).toBeLessThan((await index.body()).length / 4);
  expect(JSON.parse(gunzipSync(compressed).toString("utf8"))).toEqual(data);
  expect(Object.keys(data).sort()).toEqual(["apTopicRowIndexes", "otherCategories", "rows", "sittings"]);
  const firstQuestionIndex = data.rows.findIndex((row: unknown[]) => row[0] === "ap-2023h-am-q1");
  expect(firstQuestionIndex).toBeGreaterThanOrEqual(0);
  expect(data.rows.every((row: unknown[]) => row.length === 9 && Array.isArray(row[6]))).toBe(true);
  expect(data.apTopicRowIndexes).toContain(firstQuestionIndex);
  expect(data.apTopicRowIndexes.every((position: number) =>
    Number.isInteger(position) && position >= 0 && position < data.rows.length)).toBe(true);
});

test("year deep links, previous/next and exact search pools still work from the static page", async ({ page }) => {
  const indexes: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (indexPath(url.pathname)) indexes.push(url.pathname);
  });
  await page.goto(`${annual}&question=ap-2023h-am-q2`);
  await expect(page.getByRole("radiogroup")).toBeVisible();
  await expect(page.getByRole("button", { name: "前の問題" })).toBeEnabled();
  await page.getByRole("button", { name: "前の問題" }).click();
  await expect(page).toHaveURL(/question=ap-2023h-am-q1$/);
  await expect(page.getByRole("radiogroup")).toBeVisible();
  await page.getByRole("button", { name: "次の問題" }).click();
  await expect(page).toHaveURL(/question=ap-2023h-am-q2$/);
  await expect(page.getByRole("radiogroup")).toBeVisible();
  expect(indexes.filter(path => path.endsWith("/ap.year-2023.gz"))).toHaveLength(1);

  await page.goto("/quiz?mode=year&source=search&ids=ap-2023h-am-q2,missing,ap-2023h-am-q1");
  await expect(page).toHaveURL(/question=ap-2023h-am-q2$/);
  await expect(page.getByRole("radiogroup")).toBeVisible();
  await expect(page.getByRole("button", { name: "前の問題" })).toBeDisabled();
  expect(indexes.some(path => path.endsWith("/search-ids.gz"))).toBe(true);
});
