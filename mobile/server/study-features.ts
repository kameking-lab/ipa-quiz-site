import "server-only";
import { z } from "zod";
import bundledCatalog from "@/data/mobile/listening-audio.json";
import { listeningEpisode, studyFlags, studyFlagsOff, studyFlagsOn } from "../shared/listening";

export const iosStudyFlagsKey = "mobile:ios104:flags";
export const listeningCatalogKey = "mobile:ios104:audio";

async function readSetting(key: string): Promise<unknown> {
  const origin = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!origin || !token) return null;
  const response = await fetch(origin, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(2500),
    body: JSON.stringify(["GET", key]),
  });
  if (!response.ok) throw new Error("mobile_study_settings_unavailable");
  const payload = z.object({ result: z.string().nullable() }).parse(await response.json());
  return payload.result === null ? null : JSON.parse(payload.result) as unknown;
}

export async function mobileStudyFlags() {
  try {
    const flags = await readSetting(iosStudyFlagsKey);
    return flags === null ? studyFlagsOn : { ...studyFlagsOn, ...studyFlags.partial().strict().parse(flags) };
  } catch {
    return studyFlagsOff;
  }
}

const catalog = z.array(listeningEpisode).max(300).refine(rows =>
  new Set(rows.map(row => row.id)).size === rows.length &&
  rows.every(row => new URL(row.sample).pathname === `/ios-audio/${row.id}.sample.m4a`));

// The bundled list is the default; a KV value (even an empty list) replaces it without a deploy.
export async function mobileListeningCatalog() {
  return catalog.parse(await readSetting(listeningCatalogKey) ?? bundledCatalog);
}
