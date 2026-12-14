import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import QuestionPage from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { GET } from "@/app/api/questions/next/route";

it.each([
  ["second", 50, "エ", 670, 530],
  ["second", 55, "ア", 520, 674],
  ["first", 6, null, null, null],
  ["first", 48, null, null, null],
] as const)("第53・54回の公開判断を個別ページとAPIで一致させる (%s q%i)", async (season, number, answer, width, height) => {
  const id = `biyoshi-2026-${season}-gakka-q${number}`;
  const params = Promise.resolve({ exam: "biyoshi", yearSeason: `2026-${season}`, section: "gakka", qnum: `q${number}` });
  const response = await GET(new Request(`http://localhost/api/questions/next?id=${id}`));

  if (answer === null) {
    expect(response.status).toBe(404);
    await expect(QuestionPage({ params })).rejects.toMatchObject({ digest: "NEXT_HTTP_ERROR_FALLBACK;404" });
    return;
  }
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({ id, answer });
  const html = renderToStaticMarkup(await QuestionPage({ params }));
  const doc = new DOMParser().parseFromString(html, "text/html");
  const img = doc.querySelector(`img[src="/question-assets/biyoshi/54-q${number}.png"]`);
  expect(img?.getAttribute("width")).toBe(String(width));
  expect(img?.getAttribute("height")).toBe(String(height));
});
