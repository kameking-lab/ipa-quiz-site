import { getSortedRoutes } from "next/dist/shared/lib/router/utils";
import { expect, it } from "vitest";
import { generateMetadata, generateStaticParams } from "@/app/[exam]/frequent/page";
import { parseQuestionYearSeason } from "@/lib/seo/question-url";
import { GET as quizPool, generateStaticParams as quizPoolParams } from "@/app/assets/quiz/pools/[revision]/[pool]/route";
import { quizPoolBootstrapScript } from "@/app/quiz/pool-bootstrap";
import { getFrequencyData, getLegacyFrequency, getQuestionFrequency } from "@/lib/frequency/data";
import { quizPoolRevision } from "@/lib/questions/quiz-pool-build";
import { parseQuizPoolQuery, quizPoolSources } from "@/lib/questions/quiz-pool-index";
import { renderExamsSitemapXml } from "@/lib/seo/sitemap-xml";

it.each(["ap", "kikai-hozen3", "kikai-hozen-denki3"])("v1 %s の旧集計を読み取る", exam => {
  const data = getFrequencyData(exam);
  expect(data).not.toBeNull();
  if (!data || data.v === 2) throw new Error("v1 fixture expected");
  for (const [id, q] of Object.entries(data.q)) {
    const frequency = getLegacyFrequency(data, id);
    expect(frequency?.n5).toBe(q.n5);
    expect(frequency?.nAll).toBe(q.nAll);
    expect(frequency?.tn5).toBe(q.tn5);
    expect(getQuestionFrequency({ exam, id })).toBeUndefined();
  }
});

it("公開フラグ無効時は静的パラメータ、サイトマップ、プールを公開しない", async () => {
  expect(generateStaticParams()).toEqual([]);
  expect(renderExamsSitemapXml()).not.toContain("/frequent</loc>");
  const revision = quizPoolRevision();
  expect(quizPoolParams().some(({ pool }) => pool.endsWith(".frequent"))).toBe(false);
  const params = Promise.resolve({ revision, pool: "ap.frequent.gz" });
  expect((await quizPool(new Request("https://quiz.invalid"), { params })).status).toBe(404);
  await expect(generateMetadata({ params: Promise.resolve({ exam: "ap" }) })).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK");
  expect(quizPoolSources(parseQuizPoolQuery(new URLSearchParams("mode=frequent&exam=ap")))).toEqual([]);
});

it("静的なランキングと年度の動的セグメントが共存する", () => {
  const ranking = "/[exam]/frequent";
  expect(getSortedRoutes(["/[exam]/[yearSeason]", ranking])[0]).toBe(ranking);
  expect(parseQuestionYearSeason("frequent")).toBeNull();
});

it("bootstrap は頻出順の無効・不正なURLからプールを要求しない", () => {
  const fetcher = () => { throw new Error("unexpected fetch"); };
  const run = (search: string, modes = {}) =>
    new Function("location", "window", "fetch", quizPoolBootstrapScript("test", modes))({ search }, {}, fetcher);
  expect(() => run("?mode=frequent&exam=ap")).not.toThrow();
  expect(() => run("?mode=frequent&exam=ap&exam=fe", { ap: "v2" })).not.toThrow();
  expect(() => run("?mode=frequent&exam=ap&source=search", { ap: "v2" })).not.toThrow();
});
