/// <reference types="vite/client" />
import { LEGACY_QUESTION_SITEMAP_SIZE, legacyQuestionSitemapIds, priorityQuestionSitemapEntries, questionSitemapChunks } from "@/lib/seo/question-sitemap-chunks";
import { describe, expect, it, vi } from "vitest";
import { GET as getPrioritySitemap, generateStaticParams as priorityParams } from "@/app/sitemap/priority/[id]/route";
import { GET as getQuestionSitemap, generateStaticParams as questionParams } from "@/app/sitemap/questions/[id]/route";

import { qualificationGroupPath } from "@/lib/qualifications/groups";
import { getPublishedQualificationGroups } from "@/lib/qualifications/published-groups";
import { SITE_BASE_URL } from "@/lib/seo/config";
import { isPrioritySitemapEntry } from "@/lib/seo/sitemap-priority";
import { questionPagePath } from "@/lib/seo/question-url";
import { FP2_PRACTICAL_EDITIONS, getPracticalEdition as getFp2PracticalEdition } from "@/lib/fp2/practical";
import { FP3_PRACTICAL_EDITIONS, getPracticalEdition as getFp3PracticalEdition } from "@/lib/fp3/practical";
import {
  getSitemapQuestions,
  SITEMAP_CHUNK_SIZE,
} from "@/lib/seo/sitemap-pagination";
import {
  prioritySitemaps,
  renderBlogSitemapXml,
  renderBooksSitemapXml,
  renderExamsSitemapXml,
  renderFpPracticalSitemapXml,
  renderMainSitemapXml,
  renderQuestionsSitemapChunkXml,
  renderSitemapIndexXml,
  renderTopicsSitemapXml,
} from "@/lib/seo/sitemap-xml";

function locs(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replace(SITE_BASE_URL, ""),
  );
}

const priorityPaths = [...prioritySitemaps().values()].flatMap(locs);

const ALL_RENDERERS: ReadonlyArray<[string, () => string]> = [
  ["index", renderSitemapIndexXml],
  ["main", renderMainSitemapXml],
  ["exams", renderExamsSitemapXml],
  ["fp-practical", renderFpPracticalSitemapXml],
  ["topics", renderTopicsSitemapXml],
  ["blog", renderBlogSitemapXml],
  ["books", renderBooksSitemapXml],
  ...Array.from(prioritySitemaps(), ([id, xml]): [string, () => string] => [`priority/${id}`, () => xml]),
  ["questions[0]", () => renderQuestionsSitemapChunkXml(questionSitemapChunks()[0].id)],
];

describe("sitemap XML well-formedness", () => {
  it.each(ALL_RENDERERS)(
    "%s starts with a single UTF-8 XML declaration",
    (_name, render) => {
      const xml = render();
      expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
      // Exactly one declaration — never a doubled/embedded prolog.
      expect((xml.match(/<\?xml/g) ?? []).length).toBe(1);
    },
  );

  it.each(ALL_RENDERERS)("%s has balanced container tags", (_name, render) => {
    const xml = render();
    const opens = (xml.match(/<loc>/g) ?? []).length;
    const closes = (xml.match(/<\/loc>/g) ?? []).length;
    expect(opens).toBe(closes);
  });

  it("urlset renderers wrap entries in matched <url> elements", () => {
    for (const render of [
      renderMainSitemapXml,
      renderExamsSitemapXml,
      renderFpPracticalSitemapXml,
      renderBooksSitemapXml,
    ]) {
      const xml = render();
      expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
      const urlOpens = (xml.match(/<url>/g) ?? []).length;
      const urlCloses = (xml.match(/<\/url>/g) ?? []).length;
      expect(urlOpens).toBe(urlCloses);
      // Every <url> carries exactly one <loc>.
      expect((xml.match(/<loc>/g) ?? []).length).toBe(urlOpens);
    }
  });
});

describe("renderSitemapIndexXml", () => {
  const xml = renderSitemapIndexXml();
  const indexLocs = locs(xml);

  it("uses the sitemapindex root and lists the category sitemaps", () => {
    expect(xml).toContain(
      '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    );
    for (const name of ["main", "exams", "fp-practical", "topics", "blog", "books"]) {
      expect(indexLocs).toContain(`/sitemap/${name}.xml`);
    }
  });

  it("lists each public FP practical hub, edition and question once", () => {
    const practicalLocs = locs(renderFpPracticalSitemapXml());
    const expected = [
      "/fp1/applied", "/fp1/applied/202605", "/fp1/applied/202609",
      ...Array.from({ length: 15 }, (_, i) => `/fp1/applied/202605/${51 + i}`),
      ...Array.from({ length: 15 }, (_, i) => `/fp1/applied/202609/${51 + i}`),
      ...(["fp2", "fp3"] as const).map((exam) => `/${exam}/practical`),
      ...FP2_PRACTICAL_EDITIONS.flatMap((edition) => [
        `/fp2/practical/${edition}`,
        ...(getFp2PracticalEdition(edition)?.questions ?? []).map((q) => `/fp2/practical/${edition}/${q.number}`),
      ]),
      ...FP3_PRACTICAL_EDITIONS.flatMap((edition) => [
        `/fp3/practical/${edition}`,
        ...(getFp3PracticalEdition(edition)?.questions ?? []).map((q) => `/fp3/practical/${edition}/${q.number}`),
      ]),
    ];
    expect(practicalLocs.toSorted()).toEqual(expected.toSorted());
    expect(new Set(practicalLocs).size).toBe(practicalLocs.length);
    for (const edition of ["202605", "202609"] as const) {
      const appliedLocs = practicalLocs.filter((path) => new RegExp(`^/fp1/applied/${edition}/\\d+$`).test(path));
      expect(appliedLocs).toEqual(Array.from({ length: 15 }, (_, i) => `/fp1/applied/${edition}/${51 + i}`));
    }
  });

  it("lists every qualification chunk once, in discovery order", () => {
    // 試験別の後ろに、12/3 以前に送信済みの旧形式（0.xml〜）を番号順に載せる。
    expect(indexLocs.filter(path => path.startsWith("/sitemap/questions/"))).toEqual([
      ...questionSitemapChunks().map(({ id }) => `/sitemap/questions/${id}`),
      ...legacyQuestionSitemapIds().map(id => `/sitemap/questions/${id}`),
    ]);
    expect(legacyQuestionSitemapIds().slice(0, 3)).toEqual(["0.xml", "1.xml", "2.xml"]);
  });

  it("lists every priority sitemap first and serves each listed chunk", async () => {
    const ids = await priorityParams();
    const paths = ids.map(({ id }) => `/sitemap/priority/${id}`);
    expect(paths.length).toBeGreaterThan(1);
    expect(indexLocs.slice(0, paths.length)).toEqual(paths);
    expect(indexLocs[paths.length]).toBe("/sitemap/main.xml");
    expect(new Set(indexLocs).size).toBe(indexLocs.length);
    for (const params of ids) {
      const response = await getPrioritySitemap(new Request(`${SITE_BASE_URL}/sitemap/priority/${params.id}`), { params: Promise.resolve(params) });
      expect(response.headers.get("Content-Type")).toBe("application/xml; charset=utf-8");
      expect(await response.text()).toBe(prioritySitemaps().get(params.id));
    }
    await expect(getPrioritySitemap(new Request(`${SITE_BASE_URL}/sitemap/priority/9999.xml`), {
      params: Promise.resolve({ id: "9999.xml" }),
    })).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });

  it("excludes noindex category sitemaps (essays / success-stories)", () => {
    // /essays and /success-stories are noindex (致命傷③); listing their
    // sitemaps would contradict the crawler signal.
    expect(indexLocs).not.toContain("/sitemap/essays.xml");
    expect(indexLocs).not.toContain("/sitemap/success-stories.xml");
  });
});

/**
 * sitemap index の各エントリは、実際に配信する route handler
 * （app/sitemap/<name>.xml/route.ts）と 1:1 対応していなければならない:
 *   - index に載るが route が無い  → クローラが sitemap で 404（dead 子 sitemap）。
 *   - route があるが index に載らない → その子 sitemap がどこからも発見されない
 *     （orphan＝URL群がクロール対象から漏れる）。
 * `sitemap-render` は index の中身を、`sitemap-resolvability` は loc の解決可否を
 * 守るが、「index ↔ 配信ルートの存在対応」自体はどのテストも守っていなかった。
 * 新しい子 sitemap ルートを足して index 登録を忘れる/その逆を CI で落とす。
 */
describe("sitemap index ↔ 配信ルートの存在対応", () => {
  const indexLocs = locs(renderSitemapIndexXml());

  // app/sitemap/**/route.ts を列挙（キーのみ＝import せず＝server-only 依存を踏まない）。
  // 兄弟の app/sitemap.xml/route.ts（index 自身）は app/sitemap/ 配下でないので非対象。
  const routeKeys = Object.keys(
    import.meta.glob("../../app/sitemap/**/route.ts"),
  );

  // route キー → 配信 loc。動的（[id] 等）は接頭辞のみ返す。
  function routeToChild(
    key: string,
  ): { dynamic: true; prefix: string } | { dynamic: false; loc: string } | null {
    const m = key.match(/\/sitemap\/(.+)\/route\.ts$/);
    if (!m) return null;
    const sub = m[1];
    if (sub.includes("[")) return { dynamic: true, prefix: sub.split("/[")[0] };
    return { dynamic: false, loc: `/sitemap/${sub}` };
  }

  const childRoutes = routeKeys
    .map(routeToChild)
    .filter((r): r is NonNullable<typeof r> => r !== null);
  const staticRouteLocs = childRoutes
    .filter((r): r is { dynamic: false; loc: string } => !r.dynamic)
    .map((r) => r.loc);

  function isQuestionChunk(loc: string): boolean {
    return /^\/sitemap\/questions\/(?:[a-z0-9-]+-)?\d+\.xml$/.test(loc);
  }

  function isPriorityChunk(loc: string): boolean {
    return /^\/sitemap\/priority\/\d+\.xml$/.test(loc);
  }

  it("配信ルートを十分数検出している（空振り防止）", () => {
    // main / exams / topics / blog / books + questions/[id] = 6 想定。
    expect(childRoutes.length).toBeGreaterThanOrEqual(5);
  });

  it("全ての static 子 sitemap ルートが index に登録されている（orphan なし）", () => {
    const orphans = staticRouteLocs.filter((loc) => !indexLocs.includes(loc));
    expect(orphans).toEqual([]);
  });

  it("index の各 static エントリに配信ルートが存在する（dead エントリなし）", () => {
    const dead = indexLocs
      .filter((loc) => !isQuestionChunk(loc) && !isPriorityChunk(loc))
      .filter((loc) => !staticRouteLocs.includes(loc));
    expect(dead).toEqual([]);
  });

  it("question チャンクは動的ルート（questions/[id]）が配信している", () => {
    const hasChunks = indexLocs.some(isQuestionChunk);
    const hasQuestionsDynamic = childRoutes.some(
      (r) => r.dynamic && r.prefix === "questions",
    );
    // index がチャンクを載せるなら、それを配信する動的ルートが必ず要る。
    expect(hasChunks).toBe(true);
    expect(hasQuestionsDynamic).toBe(true);
  });

  it("priority チャンクは動的ルート（priority/[id]）が配信している", () => {
    expect(indexLocs.some(isPriorityChunk)).toBe(true);
    expect(childRoutes.some(r => r.dynamic && r.prefix === "priority")).toBe(true);
  });
});

describe("renderMainSitemapXml route contract", () => {
  const mainLocs = locs(renderMainSitemapXml());

  it("includes the homepage at top priority", () => {
    expect(mainLocs).toContain("");
    expect(renderMainSitemapXml()).toMatch(/<priority>1<\/priority>/);
  });

  it("includes representative public routes", () => {
    for (const path of ["/about", "/topics", "/blog", "/stats"]) {
      expect(mainLocs).toContain(path);
    }
  });

  it("omits 301-redirect routes (canonical destinations only)", () => {
    // /quiz and /support 301-redirect (next.config.ts).
    expect(mainLocs).not.toContain("/quiz");
    expect(mainLocs).not.toContain("/support");
    for (const path of ["/ranking", "/student", "/referral", "/success-stories"]) {
      expect(mainLocs).not.toContain(path);
    }
  });

  it("omits noindex routes", () => {
    for (const path of [
      "/essays",
      "/success-stories",
      "/bookmarks",
      "/review",
      "/quiz/stream",
      "/my-progress",
    ]) {
      expect(mainLocs).not.toContain(path);
    }
  });

  it("omits dates without a content source, including the home and group pages", () => {
    const xml = renderMainSitemapXml();
    for (const url of [SITE_BASE_URL, ...getPublishedQualificationGroups().map(({group}) => SITE_BASE_URL + qualificationGroupPath(group.slug))]) {
      const entry = xml.split("<url>").find(item => item.startsWith(`<loc>${url}</loc>`));
      expect(entry).toBeDefined();
      expect(entry).not.toContain("<lastmod>");
    }
  });
});

it("omits category paths shadowed by electrical paper routes, keeping the papers", () => {
  const paths = locs(renderExamsSitemapXml());
  expect(paths.some(path => /^\/denken[123]\/topic\//.test(path))).toBe(false);
  for (const exam of ["denken1", "denken2", "denken3"]) {
    expect(paths.some(path => path.startsWith("/" + exam + "/"))).toBe(true);
  }
});

describe("renderBooksSitemapXml", () => {
  const xml = renderBooksSitemapXml();
  const bookLocs = locs(xml);

  it("lists the index plus one route per recommended-books exam", () => {
    expect(bookLocs).toContain("/recommended-books");
    // 13 exam-specific pages (ip..au) + the index.
    expect(bookLocs.length).toBe(14);
    for (const exam of ["ip", "sg", "fe", "ap", "sc", "nw", "db", "es", "st", "sa", "pm", "sm", "au"]) {
      expect(bookLocs).toContain(`/recommended-books/${exam}`);
    }
  });

  it("does not date book reviews from unrelated question edits", () => {
    expect(xml).not.toContain("<lastmod>");
  });
});

describe("renderQuestionsSitemapChunkXml pagination", () => {
  function fetchChunk(id: string) {
    return getQuestionSitemap(new Request(`${SITE_BASE_URL}/sitemap/questions/${id}`), {
      params: Promise.resolve({ id }),
    });
  }

  it("serves every indexed and legacy question sitemap as bounded UTF-8 XML within 2 seconds per file", async () => {
    const indexed = locs(renderSitemapIndexXml())
      .filter(path => path.startsWith("/sitemap/questions/"))
      .map(path => path.slice("/sitemap/questions/".length));
    const expected = getSitemapQuestions().map(questionPagePath);
    const legacy = Array.from({ length: Math.ceil(expected.length / LEGACY_QUESTION_SITEMAP_SIZE) }, (_, i) => `${i}.xml`);
    expect(legacy).toEqual(expect.arrayContaining(["0.xml", "1.xml", "2.xml"]));
    const ids = (await questionParams()).map(({ id }) => id);
    // 旧形式（0.xml〜）も親 index に載せ、試験別と合わせて配信分すべてを列挙する。
    expect(indexed).toEqual(expect.arrayContaining(legacy));
    expect(ids.toSorted()).toEqual(indexed.toSorted());
    expect(renderSitemapIndexXml()).toMatch(/\/sitemap\/questions\/[^<]+-\d+\.xml<\/loc><lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);

    const parser = new DOMParser();
    const ns = "http://www.sitemaps.org/schemas/sitemap/0.9";
    for (const id of ids) {
      const start = performance.now();
      const response = await fetchChunk(id);
      const body = await response.arrayBuffer();
      expect(performance.now() - start, id).toBeLessThan(2_000);
      expect(response.status, id).toBe(200);
      expect(response.headers.get("Content-Type"), id).toBe("application/xml; charset=utf-8");
      expect(body.byteLength, id).toBeLessThanOrEqual(50_000_000);
      const xml = new TextDecoder("utf-8", { fatal: true }).decode(body);
      expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), id).toBe(true);
      const doc = parser.parseFromString(xml, "application/xml");
      expect(doc.documentElement.localName, id).toBe("urlset");
      expect(doc.documentElement.namespaceURI, id).toBe(ns);
      const count = doc.getElementsByTagNameNS(ns, "url").length;
      expect(count, id).toBeGreaterThan(0);
      expect(doc.getElementsByTagNameNS(ns, "loc").length, id).toBe(count);
      const page = legacy.indexOf(id);
      if (page === -1) {
        expect(count, id).toBeLessThanOrEqual(SITEMAP_CHUNK_SIZE);
      } else {
        const offset = page * LEGACY_QUESTION_SITEMAP_SIZE;
        expect(count, id).toBeLessThanOrEqual(LEGACY_QUESTION_SITEMAP_SIZE);
        expect(locs(xml), id).toEqual(expected.slice(offset, offset + LEGACY_QUESTION_SITEMAP_SIZE));
      }
    }
  });

  it("rejects unknown IDs and respects the content gate for both URL formats", async () => {
    for (const id of ["00.xml", "9999.xml", "missing-1.xml"]) {
      await expect(fetchChunk(id)).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    }
    const named = questionSitemapChunks()[0].id;
    vi.stubEnv("WEB_STRICT_CONTENT_GATE", "true");
    try {
      expect(await questionParams()).toEqual([]);
      for (const id of ["0.xml", named]) {
        await expect(fetchChunk(id)).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
      }
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("partitions all indexable questions across chunks without loss or overlap", () => {
    const seen = priorityPaths.filter(path => path.startsWith("/q/"));
    for (const { id, exam } of questionSitemapChunks()) {
      const chunkLocs = locs(renderQuestionsSitemapChunkXml(id));
      expect(chunkLocs.length).toBeLessThanOrEqual(SITEMAP_CHUNK_SIZE);
      expect(chunkLocs.every(path => path.startsWith(`/q/${exam}/`))).toBe(true);
      seen.push(...chunkLocs);
    }
    // No URL appears in two chunks.
    const uniquePaths = new Set(seen);
    expect(uniquePaths.size).toBe(seen.length);
    expect(uniquePaths).toEqual(new Set(getSitemapQuestions().map(questionPagePath)));
  });

  it("returns a well-formed but empty urlset for an out-of-range chunk", () => {
    const xml = renderQuestionsSitemapChunkXml("missing-1.xml");
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain("<urlset");
    expect((xml.match(/<url>/g) ?? []).length).toBe(0);
  });
});

describe("priority sitemap cohort", () => {
  it("includes search, national and IPA hubs and only their configured years", () => {
    expect(isPrioritySitemapEntry("kikai-hozen")).toBe(true);
    expect(isPrioritySitemapEntry("josanshi", 2025)).toBe(true);
    expect(isPrioritySitemapEntry("es", 2026)).toBe(true);
    expect(isPrioritySitemapEntry("sc", 2024)).toBe(false);
    expect(isPrioritySitemapEntry("sc", 2027)).toBe(false);
    expect(isPrioritySitemapEntry("takken", 2025)).toBe(false);

    const examPaths = locs(renderExamsSitemapXml());
    for (const path of ["/kikai-hozen", "/josanshi", "/es", "/kangoshi/2025-annual"]) {
      expect(priorityPaths).toContain(path);
      expect(examPaths).not.toContain(path);
    }
    expect(examPaths).toContain("/kangoshi/2024-annual");
    expect(examPaths).toContain("/takken");
    expect(priorityPaths).not.toContain("/kangoshi/2024-annual");
    expect(priorityPaths).not.toContain("/takken");

    const expectedQuestions = getSitemapQuestions()
      .filter(q => isPrioritySitemapEntry(q.exam, q.year)).map(questionPagePath);
    expect(new Set(priorityPaths.filter(path => path.startsWith("/q/")))).toEqual(new Set(expectedQuestions));
  });

  it("keeps recorded question lastmod, omits unsourced dates, and emits no ranking tags", () => {
    const dated = priorityQuestionSitemapEntries().find(entry => entry.date);
    const xml = [...prioritySitemaps().values()].join("");
    expect(dated).toBeDefined();
    expect(xml).toContain(`<loc>${SITE_BASE_URL}${dated?.path}</loc><lastmod>${dated?.date}</lastmod></url>`);
    expect(xml).toContain(`<loc>${SITE_BASE_URL}/kangoshi</loc></url>`);
    expect(xml).not.toMatch(/<changefreq>|<priority>/);
  });

  it("keeps index and child files within protocol limits", () => {
    const files = [
      ...ALL_RENDERERS.map(([, render]) => render()),
      ...questionSitemapChunks().map(({ id }) => renderQuestionsSitemapChunkXml(id)),
    ];
    for (const xml of files) {
      expect(locs(xml).length).toBeLessThanOrEqual(50_000);
      expect(Buffer.byteLength(xml)).toBeLessThanOrEqual(50_000_000);
    }
    for (const xml of prioritySitemaps().values()) {
      expect(locs(xml).length).toBeLessThanOrEqual(SITEMAP_CHUNK_SIZE);
      expect(locs(xml).length).toBeGreaterThan(0);
    }
  });

  it("omits priority question URLs when the existing strict content gate is enabled", () => {
    vi.stubEnv("WEB_STRICT_CONTENT_GATE", "true");
    try {
      const paths = [...prioritySitemaps().values()].flatMap(locs);
      expect(paths).toContain("/kangoshi");
      expect(paths.some(path => path.startsWith("/q/"))).toBe(false);
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
