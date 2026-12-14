import { describe, expect, it, vi } from "vitest";
import { descriptionLinksTsv, resolveListeningVideoDestination, resolvePublishedVideos } from "@/scripts/lib/published-youtube";
import { youtubeSiteRoutes } from "@/scripts/lib/youtube-site-routes";

vi.mock("@/data/questions", async () => {
  const { AP_QUESTIONS_2025_AUTUMN: ap } = await import("@/data/questions/ap/by-year/2025-autumn");
  const { KENKI2_QUESTIONS: kenki2 } = await import("@/data/questions/kenki2");
  return { ALL_QUESTIONS: [...ap, ...kenki2], QUESTIONS_BY_EXAM: { ap, kenki2 } };
});

const header = "channel\tchannelName\tunitId\texam\tsitting\turl\tpublishedAt\tsiteLink";

function row(unitId: string, id = "TestVideo01") {
  return [
    "@kakomon-example", "資格チャンネル", unitId, "資格名", "公開動画の題名",
    `https://www.youtube.com/watch?v=${id}`, "2026-12-03 18:30", "https://www.kakomon-ai.jp/",
  ].join("\t");
}

function siteRoutes(exam: string, rounds: string[], sessions: string[] = []) {
  return new Map([[exam, {
    qualification: `/${exam}`,
    editions: new Map(rounds.map((round) => [round, { path: `/${exam}/${round}`, round, sessions: new Set(sessions) }])),
  }]]);
}

describe("公開済み動画 TSV", () => {
  it.each([
    ["kogai-18-2026a-gakka-full", "kogai-18", 2026, "annual", "gakka"],
    ["db-2025a-all-full", "db", 2025, "autumn", "all"],
    ["fp2-2025j-gakka-full", "fp2", 2025, "january", "gakka"],
    ["chizai3-2026j-all-full", "chizai3", 2026, "july", "all"],
    ["kenki2-2026a-type3", "kenki2", 2026, "annual", "kenki-type3"],
    ["katei-shoku-chorij1-2025-second-gakka-full", "katei-shoku-chori", 2025, "second", "gakka"],
    ["zensho-bido2-2026a-gakka-full", "zensho-bido", 2026, "annual", "gakka-II"],
    ["kaikeishi-2026-round2", "kaikeishi", 2026, "round2", "all"],
    ["biyoshi-2026s-gakka-full", "biyoshi", 2026, "second", "gakka"],
  ] as const)("interprets %s and links to the verified edition", (unitId, examCode, year, periodCode, sessionCode) => {
    const round = `${year}-${periodCode}`;
    const source = `\uFEFF${header}\r\n${row(unitId)}\r\n`;
    const sessions = sessionCode === "all" ? [] : [sessionCode];
    const { linked, skipped } = resolvePublishedVideos(source, siteRoutes(examCode, [round], sessions));
    expect(skipped).toEqual([]);
    expect(linked[0].video).toMatchObject({
      examCode, year, periodCode, sessionCode, publishedAt: "2026-12-03T18:30:00+09:00",
    });
    const url = new URL(linked[0].landingUrl);
    expect(url.pathname).toBe(`/${examCode}/${round}`);
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: "youtube",
      utm_medium: "video",
      utm_campaign: `${examCode}-${round}`,
    });
  });

  it("links a library video to its exact paper and validates its round and session", () => {
    const paperId = "emkohyo-EM20261808";
    const qualification = "sagyo-kankyo-sokuteishi";
    const routes = youtubeSiteRoutes();
    const { linked, skipped } = resolvePublishedVideos(`${header}\n${row("library-emkohyo-66-2026a-gakka-full")}`, routes);
    expect(skipped).toEqual([]);
    const { video } = linked[0];
    expect(video).toMatchObject({ examCode: qualification, libraryPaperId: paperId });
    const landing = new URL(linked[0].landingUrl);
    expect(landing.pathname).toBe(`/e-learning/exams/${paperId}`);
    expect(landing.searchParams.get("utm_campaign")).toBe("sagyo-kankyo-sokuteishi-2026-august");
    expect(resolveListeningVideoDestination({ ...video, year: 2025 }, routes)).toHaveProperty("reason", expect.stringContaining(paperId));
    expect(resolveListeningVideoDestination({ ...video, sessionCode: "practical" }, routes)).toHaveProperty("reason", expect.stringContaining("公開区分 practical"));
  });

  it("resolves AP autumn and rejects a construction machinery session absent from the published round", () => {
    const routes = youtubeSiteRoutes();
    const source = [header, row("ap-2025a-am-full"), row("kenki2-2026a-type7", "TestVideo02"), row("kenki2-2026a-type6", "TestVideo03")].join("\n");
    const { linked, skipped } = resolvePublishedVideos(source, routes);
    expect(linked.map(({ unitId }) => unitId)).toEqual(["ap-2025a-am-full", "kenki2-2026a-type6"]);
    const apLanding = new URL(linked[0].landingUrl);
    expect(apLanding.pathname).toBe("/ap/2025-autumn");
    expect(apLanding.searchParams.get("utm_campaign")).toBe("ap-2025-autumn");
    const reason = "kenki2/2026-annual に公開区分 kenki-type7 がありません";
    expect(skipped).toEqual([{ unitId: "kenki2-2026a-type7", reason }]);
    expect(resolveListeningVideoDestination({ ...linked[1].video, sessionCode: "kenki-type7" }, routes)).toEqual({ reason });
  });

  it.each([
    { rounds: ["2024-autumn"], reason: "公開回なし" },
    { rounds: ["2025-annual", "2025-autumn"], reason: "公開回が複数（annual・autumn）" },
  ])("skips an abbreviation with no unique published round among $rounds", ({ rounds, reason }) => {
    const unitId = "ap-2025a-am-full";
    const { linked, skipped } = resolvePublishedVideos(`${header}\n${row(unitId)}`, siteRoutes("ap", rounds, ["am"]));
    expect(linked).toEqual([]);
    expect(skipped).toEqual([{ unitId, reason: expect.stringContaining(reason) }]);
  });

  it("falls back to the qualification and reports missing exams and duplicate IDs", () => {
    const source = [
      header,
      row("takken-2025o-all-full"),
      row("takken-2024o-gakka-full"),
      row("unknown-2025a-all-full", "TestVideo02"),
    ].join("\n");
    const { linked, skipped } = resolvePublishedVideos(source, siteRoutes("takken", ["2025-annual"]));
    expect(linked).toHaveLength(1);
    expect(linked[0].destination).toBe("qualification");
    expect(new URL(linked[0].landingUrl).pathname).toBe("/takken");
    expect(skipped.map(({ unitId }) => unitId)).toEqual(["takken-2024o-gakka-full", "unknown-2025a-all-full"]);
    expect(descriptionLinksTsv(linked)).toBe([
      "videoUrl\tlandingUrl\tdescription",
      `https://www.youtube.com/watch?v=TestVideo01\t${linked[0].landingUrl}\t"この資格の問題・解説を過去問AIで確認する`,
      linked[0].landingUrl,
      '過去問解説を続けて聞きたい方は、チャンネル登録をお願いします。"',
      "",
    ].join("\n"));
  });

  it("cannot verify a specific session without a published round", () => {
    const unitId = "takken-2025o-gakka-full";
    expect(resolvePublishedVideos(`${header}\n${row(unitId)}`, siteRoutes("takken", ["2024-october"], ["gakka"]))).toEqual({
      linked: [], skipped: [{ unitId, reason: "takken/2025-october に公開区分 gakka がありません" }],
    });
  });

  it("rejects a different input format and skips a non-YouTube URL", () => {
    expect(() => resolvePublishedVideos("url\ttitle", new Map())).toThrow(/列/);
    const invalid = row("takken-2025o-gakka-full").replace("www.youtube.com", "example.com");
    expect(resolvePublishedVideos(`${header}\n${invalid}`, new Map())).toMatchObject({
      linked: [],
      skipped: [{ unitId: "takken-2025o-gakka-full" }],
    });
  });
});
