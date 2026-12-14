// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET } from "@/app/sitemap/questions/[id]/route";
import { SITE_BASE_URL } from "@/lib/seo/config";
import * as pagination from "@/lib/seo/sitemap-pagination";
import * as contentDates from "@/lib/seo/question-content-date";
import { LEGACY_QUESTION_SITEMAP_SIZE } from "@/lib/seo/question-sitemap-chunks";

// sitemap-render.test.ts はテスト収集時に prioritySitemaps() でキャッシュを作る。
// 別ファイルで最初の GET を計測し、全問題の集計と日付照合が計測内で走ったことを確認する。
it("generates 0.xml from a cold question sitemap cache within 2 seconds", async () => {
  const questions = vi.spyOn(pagination, "getSitemapQuestions");
  const dates = vi.spyOn(contentDates, "questionContentDates");
  const id = "0.xml";
  const request = new Request(`${SITE_BASE_URL}/sitemap/questions/${id}`);
  const start = performance.now();
  const response = await GET(request, { params: Promise.resolve({ id }) });
  const body = await response.arrayBuffer();
  const elapsed = performance.now() - start;

  expect(questions).toHaveBeenCalledOnce();
  expect(dates).toHaveBeenCalled();
  expect(response.status).toBe(200);
  expect(new TextDecoder().decode(body).match(/<url>/g)).toHaveLength(LEGACY_QUESTION_SITEMAP_SIZE);
  expect(elapsed).toBeLessThan(2_000);
});
