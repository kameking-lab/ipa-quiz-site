import { QUESTION_SEASONS, type Season } from "@/lib/questions/types";
import { SITE_BASE_URL } from "@/lib/seo/config";
import { youtubeWatchUrl } from "@/lib/youtube/presentation";
import { youtubeListeningVideoSchema, type YoutubeListeningVideo } from "@/lib/youtube/schema";

const header = "channel\tchannelName\tunitId\texam\tsitting\turl\tpublishedAt\tsiteLink";
const shortPeriods: Readonly<Partial<Record<string, readonly Season[]>>> = {
  a: ["annual", "autumn"],
  c: ["cbt"],
  e: ["early"],
  j: ["january", "july"],
  l: ["late"],
  o: ["october"],
  p: ["published"],
  s: ["spring"],
};

// Some video units use one code per grade even though the site lists the grades together.
const examCodes: Readonly<Partial<Record<string, string>>> = {
  "katei-shoku-chori2": "katei-shoku-chori",
  "katei-shoku-chorij1": "katei-shoku-chori",
  "zensho-bido2": "zensho-bido",
  "zensho-bido3": "zensho-bido",
};

const periodOverrides: Readonly<Partial<Record<string, Season>>> = {
  "biyoshi-2026s": "second", // 第54回（9月実施）
};

const sessionOverrides: Readonly<Partial<Record<string, string>>> = {
  "chizai1-patent-practical": "practical",
  "zensho-bido2-gakka": "gakka-II",
  "zensho-bido3-gakka": "gakka-III",
};

export const metalsPaper = {
  examCode: "sagyo-kankyo-sokuteishi",
  libraryPaperId: "emkohyo-EM20261808",
  subject: "金属類",
  date: "2026-08-20",
  year: 2026,
  periodCode: "august",
  sessionCode: "gakka",
} as const;

function parseUnitId(unitId: string) {
  if (unitId === "library-emkohyo-66-2026a-gakka-full") {
    const { examCode, libraryPaperId, year, periodCode, sessionCode } = metalsPaper;
    return { examCode, libraryPaperId, year, periods: [periodCode], sessionCode };
  }
  const match = /^([a-z0-9-]+?)-(\d{4})([a-z])?(?:-([a-z0-9-]+))?$/.exec(unitId.replace(/-full$/, ""));
  if (!match) return;
  const [, sourceExam, year, shortPeriod, suffix = ""] = match;
  const [explicitPeriod, ...rest] = suffix.split("-");
  const explicit = shortPeriod
    ? periodOverrides[`${sourceExam}-${year}${shortPeriod}`]
    : QUESTION_SEASONS.find((season) => season === explicitPeriod);
  const periods = explicit ? [explicit] : shortPeriods[shortPeriod];
  if (!periods) return;
  const examCode = examCodes[sourceExam] ?? sourceExam;
  const session = (shortPeriod ? suffix : rest.join("-")) || "all";
  const sessionCode = sessionOverrides[`${sourceExam}-${session}`]
    ?? (examCode === "kenki2" && /^type\d+$/.test(session) ? `kenki-${session}` : session);
  return { examCode, year: Number(year), periods, sessionCode };
}

export interface ExamVideoEdition {
  path: string;
  round: string;
  sessions: ReadonlySet<string>;
}

export type ExamVideoRoutes = ReadonlyMap<string, {
  qualification: string;
  editions: ReadonlyMap<string, ExamVideoEdition>;
}>;

interface LinkedVideo {
  unitId: string;
  video: YoutubeListeningVideo;
  landingUrl: string;
  destination: "edition" | "qualification";
}

export function resolveListeningVideoDestination(
  video: YoutubeListeningVideo,
  routesByExam: ExamVideoRoutes,
): { path: string; destination: LinkedVideo["destination"] } | { reason: string } {
  const { examCode, year, periodCode, sessionCode, libraryPaperId } = video;
  const routes = routesByExam.get(examCode);
  if (!routes) return { reason: `公開試験コード ${examCode} に対応する資格ページがありません` };

  const round = `${year}-${periodCode}`;
  const edition = routes.editions.get(libraryPaperId ?? round);
  if (libraryPaperId && edition?.round !== round) {
    return { reason: `${examCode}/${round} に対応する公開問題冊子 ${libraryPaperId} がありません` };
  }
  if (sessionCode !== "all" && !edition?.sessions.has(sessionCode)) {
    return { reason: `${examCode}/${libraryPaperId ?? round} に公開区分 ${sessionCode} がありません` };
  }
  return edition
    ? { path: edition.path, destination: "edition" }
    : { path: routes.qualification, destination: "qualification" };
}

export function resolvePublishedVideos(source: string, routesByExam: ExamVideoRoutes) {
  const [columns, ...rows] = source.split(/\r?\n/);
  if (columns?.replace(/^\uFEFF/u, "") !== header) throw new Error("公開済み動画 TSV の列が一致しません");

  const linked: LinkedVideo[] = [];
  const skipped: { unitId: string; reason: string }[] = [];
  const seen = new Set<string>();
  for (const [index, row] of rows.entries()) {
    if (row === "") continue;
    const fields = row.split("\t");
    const [channelHandle, , unitId = `行${index + 2}`, , title, watchUrl, publishedAt] = fields;
    const unit = parseUnitId(unitId);
    const youtubeId = /^https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})$/u.exec(watchUrl ?? "")?.[1];
    const timestamp = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})$/u.exec(publishedAt ?? "");
    if (fields.length !== 8 || !unit || !youtubeId || !timestamp) {
      skipped.push({ unitId, reason: "列数・unitId・動画 URL・公開日時のいずれかが不正" });
      continue;
    }
    const { periods, ...edition } = unit;
    const routes = routesByExam.get(edition.examCode);
    if (!routes) {
      skipped.push({ unitId, reason: `公開試験コード ${edition.examCode} に対応する資格ページがありません` });
      continue;
    }
    const candidates = periods.length === 1 ? periods : periods.filter((period) =>
      routes.editions.has(`${edition.year}-${period}`)
    );
    if (candidates.length !== 1) {
      const detail = candidates.length === 0 ? `公開回なし（候補 ${periods.join("・")}）` : `公開回が複数（${candidates.join("・")}）`;
      skipped.push({ unitId, reason: `${edition.examCode} ${edition.year}年の回を特定できません。${detail}` });
      continue;
    }
    const parsed = youtubeListeningVideoSchema.safeParse({
      ...edition, periodCode: candidates[0], youtubeId, channelHandle, title,
      publishedAt: `${timestamp[1]}T${timestamp[2]}:00+09:00`,
    });
    if (!parsed.success || seen.has(youtubeId)) {
      skipped.push({ unitId, reason: "動画メタデータが不正、または YouTube ID が重複" });
      continue;
    }
    const video = parsed.data;
    const target = resolveListeningVideoDestination(video, routesByExam);
    if ("reason" in target) {
      skipped.push({ unitId, reason: target.reason });
      continue;
    }
    seen.add(youtubeId);
    const round = `${video.year}-${video.periodCode}`;
    const landing = new URL(target.path, SITE_BASE_URL);
    landing.search = new URLSearchParams({
      utm_source: "youtube",
      utm_medium: "video",
      utm_campaign: `${video.examCode}-${round}`,
    }).toString();
    linked.push({ unitId, video, landingUrl: landing.href, destination: target.destination });
  }
  return { linked, skipped };
}

export function descriptionLinksTsv(links: readonly LinkedVideo[]): string {
  const rows = links.map(({ video, landingUrl, destination }) => {
    const description = [
      destination === "edition" ? "動画と同じ回の問題・解説を過去問AIで確認する" : "この資格の問題・解説を過去問AIで確認する",
      landingUrl,
      "過去問解説を続けて聞きたい方は、チャンネル登録をお願いします。",
    ].join("\n");
    // TSV の複数行セルはダブルクォートで囲む。
    return `${youtubeWatchUrl(video.youtubeId)}\t${landingUrl}\t"${description.replaceAll('"', '""')}"`;
  });
  return ["videoUrl\tlandingUrl\tdescription", ...rows, ""].join("\n");
}
