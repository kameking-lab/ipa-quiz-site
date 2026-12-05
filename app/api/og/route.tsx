import { questionFormatCopy } from "@/lib/questions/format-copy";
import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { ImageResponse } from "next/og";
import { CARD_LABELS, cardQualification, parseStudyCard } from "@/lib/sharing/card";
import { qualificationStudyArt } from "@/lib/home/study-room";
import { DEFAULT_OG_PATH, OG_IMAGE_SIZE, pastQuestionsOgLabel } from "@/lib/seo/og-image";
import glyphAdvances from "./glyph-advances.json";

export const runtime = "nodejs";

const FONT_FAMILY = "Noto Sans JP, OG Symbols";
const CACHE_CONTROL = "public, immutable, no-transform, max-age=31536000, s-maxage=31536000";
const TITLE_WIDTH = 564;
const MAX_TITLE_LENGTH = 120;
const DEFAULT_TITLE = "過去問AI";
const wordBoundaries = new Intl.Segmenter("ja", { granularity: "word" });

// Generated from the hmtx and cmap tables in the two local fonts. Measuring
// their advances keeps lines inside the square crop and skips remote fallbacks.
const advances = new Map<string, number>();
for (const [advance, characters] of Object.entries(glyphAdvances)) {
  for (const character of characters) advances.set(character, Number(advance) / 1000);
}

function localAsset(read: () => Promise<Buffer>) {
  let cached: Promise<Buffer> | undefined;
  return () => {
    cached ??= read().catch((error: unknown) => {
      cached = undefined;
      throw error;
    });
    return cached;
  };
}

const loadJapaneseFont = localAsset(() => readFile(join(process.cwd(), "public/fonts/noto-sans-jp-700.woff")));
const loadSymbolFont = localAsset(() => readFile(join(process.cwd(), "app/api/og/og-symbols.ttf")));
const loadMascot = localAsset(() => readFile(join(process.cwd(), "app/api/og/chihuahua.png")));
const loadDefault = localAsset(() => readFile(join(process.cwd(), "public/brand", basename(DEFAULT_OG_PATH))));
let fonts: ReturnType<typeof readFonts> | undefined;

async function readFonts() {
  const [japanese, symbols] = await Promise.all([loadJapaneseFont(), loadSymbolFont()]);
  return [
    { name: "Noto Sans JP", data: new Uint8Array(japanese).buffer, weight: 700 as const, style: "normal" as const },
    { name: "OG Symbols", data: new Uint8Array(symbols).buffer, weight: 700 as const, style: "normal" as const },
  ];
}

function loadFonts() {
  fonts ??= readFonts().catch((error: unknown) => {
    fonts = undefined;
    throw error;
  });
  return fonts;
}

function safeCount(value: string | null): number {
  return value && /^\d{1,7}$/.test(value) ? Number(value) : 0;
}

function safeTitle(value: string | null): string {
  const title = value?.replace(/\s+/gu, " ").trim() ?? "";
  const characters = Array.from(title);
  return characters.length <= MAX_TITLE_LENGTH && characters.every(character => advances.has(character))
    ? title : "";
}

function textWidth(text: string): number {
  return Array.from(text).reduce((sum, character) => sum + (advances.get(character) ?? 1), 0);
}

function titleLayout(title: string): { lines: string[]; fontSize: number } {
  const singleSize = Math.min(78, Math.floor(TITLE_WIDTH / textWidth(title)));
  if (singleSize >= 61) return { lines: [title], fontSize: singleSize };

  const breaks = new Set(Array.from(wordBoundaries.segment(title), ({ index }) => index));
  let best = { lines: [title], fontSize: singleSize };
  let bestScore = -Infinity;
  let index = 0;
  for (const character of title) {
    index += character.length;
    const left = title.slice(0, index).trimEnd();
    const right = title.slice(index).trimStart();
    if (!right || /^[）)」』・ーぁぃぅぇぉっゃゅょァィゥェォッャュョ]/u.test(right)) continue;
    if (/[（(「『]$/u.test(left) || /\d$/u.test(left) && /^[\d年月日]/u.test(right)) continue;
    const [leftWidth, rightWidth] = [textWidth(left), textWidth(right)];
    const fontSize = Math.min(70, Math.floor(TITLE_WIDTH / Math.max(leftWidth, rightWidth)));
    const boundary = title[index - 1] === " " || title[index] === " ";
    const score = fontSize + (boundary ? 12 : breaks.has(index) ? 5 : 0) - Math.abs(leftWidth - rightWidth) / 3;
    if (score > bestScore) {
      best = { lines: [left, right], fontSize };
      bestScore = score;
    }
  }
  return best;
}

function cardCopy(params: URLSearchParams) {
  const type = params.get("type");
  const count = safeCount(params.get("count"));
  const streak = safeCount(params.get("streak"));
  const title = safeTitle(questionFormatCopy(params.get("title") ?? ""));
  const days = streak.toLocaleString("ja-JP") + "日";
  const solved = count.toLocaleString("ja-JP") + "問";
  switch (type) {
    case "exam":
    case "topic":
      return { title, detail: count > 0 ? pastQuestionsOgLabel(count, params.get("kind") === "公式例題" ? "公式例題" : "過去問") : "" };
    case "question":
      return { title, detail: "答えと解説" };
    case "faq":
      return { title, detail: count > 0 ? solved : "" };
    case "streak":
      return { title: title || "連続学習", detail: days + "連続・" + solved };
    case "session":
      return { title: title || "セッション完了", detail: solved + "・正答率" + Math.min(100, safeCount(params.get("accuracy"))) + "%" };
    case "badge":
      return { title: safeTitle(questionFormatCopy(params.get("badge") ?? "")) || title || "バッジ獲得", detail: streak ? days + "連続" : "" };
    default:
      return { title, detail: "" };
  }
}

async function renderCard(title: string, detail: string) {
  const [font, art] = await Promise.all([loadFonts(), loadMascot()]);
  const layout = titleLayout(title);
  return new ImageResponse(
    <div style={{ ...OG_IMAGE_SIZE, position: "relative", display: "flex", justifyContent: "center",
      background: "#fc80a2", color: "#39161d", fontFamily: FONT_FAMILY, fontWeight: 700 }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse embeds the local image. */}
      <img alt="" src={"data:image/png;base64," + art.toString("base64")} width={356} height={356}
        style={{ position: "absolute", top: detail ? 28 : 43, left: 422 }} />
      <div style={{ position: "absolute", top: 394, left: 285, width: 630, height: detail ? 154 : 187,
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        {layout.lines.map((line, index) => (
          <div key={index} style={{ fontSize: layout.fontSize, lineHeight: 1.06, whiteSpace: "nowrap" }}>{line}</div>
        ))}
      </div>
      {detail && (
        <div style={{ position: "absolute", top: 554, left: 285, width: 630, height: 53, display: "flex",
          justifyContent: "center", alignItems: "center", fontSize: 38, color: "#532536" }}>{detail}</div>
      )}
    </div>,
    { ...OG_IMAGE_SIZE, fonts: font, headers: { "Cache-Control": CACHE_CONTROL } },
  );
}

async function defaultImage(cacheControl: string) {
  return new Response(new Uint8Array(await loadDefault()), {
    headers: { "Content-Type": "image/png", "Cache-Control": cacheControl },
  });
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const exam = params.get("exam") ?? "";
  try {
    if (params.get("type") === "study-card") {
      const card = parseStudyCard(params);
      const qualification = cardQualification(exam);
      if (!card || !qualification || params.getAll("exam").length !== 1 || params.getAll("type").length !== 1) {
        return new Response("Invalid study card", { status: 400 });
      }
      const image = await renderStudyCard(exam, safeTitle(qualification.name) || DEFAULT_TITLE, card);
      return new Response(await image.arrayBuffer(), { headers: image.headers });
    }
    const { title, detail } = cardCopy(params);
    if (!title) return defaultImage(CACHE_CONTROL);
    const image = await renderCard(title, detail);
    // ImageResponse renders while the body is read, so catch failures before headers are sent.
    return new Response(await image.arrayBuffer(), { headers: image.headers });
  } catch (error) {
    console.error("[og] image generation failed", error);
    return defaultImage("public, no-transform, max-age=300, s-maxage=3600");
  }
}

async function renderStudyCard(exam: string, name: string, card: NonNullable<ReturnType<typeof parseStudyCard>>) {
  const artFile = basename(qualificationStudyArt(exam));
  const [font, art, { default: sharp }] = await Promise.all([
    loadFonts(),
    readFile(join(process.cwd(), "public/images/home/study-room-mascots", artFile)),
    import("sharp"),
  ]);
  // The OG renderer recognizes WebP dimensions but does not paint WebP layers into PNG.
  const png = await sharp(art).resize({ width: 335, height: 410, fit: "inside" }).png().toBuffer();
  return new ImageResponse(
    <div style={{ ...OG_IMAGE_SIZE, display: "flex", alignItems: "center", padding: "56px 68px",
      fontFamily: FONT_FAMILY, fontWeight: 700, color: "#172f3f", background: "#f8f4e8" }}>
      <div style={{ display: "flex", flexDirection: "column", width: "720px", gap: "24px" }}>
        <div style={{ display: "flex", fontSize: "24px", color: "#2a645e" }}>過去問AI</div>
        <div style={{ display: "flex", fontSize: "38px", lineHeight: 1.23 }}>{name}</div>
        <div style={{ display: "flex", fontSize: "56px", lineHeight: 1.2 }}>{CARD_LABELS[card.kind]}</div>
        <div style={{ display: "flex", gap: "16px" }}>
          {[["正解済み", `${card.mastered.toLocaleString("ja-JP")} / ${card.total.toLocaleString("ja-JP")}問`],
            ["連続学習", `${card.streak.toLocaleString("ja-JP")}日`]].map(([label, value]) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: "6px",
                padding: "14px 22px", borderRadius: "19px", background: "#e3eee7" }}>
                <div style={{ display: "flex", fontSize: "20px", color: "#2a645e" }}>{label}</div>
                <div style={{ display: "flex", fontSize: "34px" }}>{value}</div>
              </div>
            ))}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders an embedded asset */}
      <img alt="" src={`data:image/png;base64,${png.toString("base64")}`} width={335} height={410}
        style={{ objectFit: "contain", flexShrink: 0, marginLeft: "12px" }} />
    </div>,
    { ...OG_IMAGE_SIZE, fonts: font,
      headers: { "Cache-Control": "public, no-transform, max-age=86400, s-maxage=604800" } },
  );
}
