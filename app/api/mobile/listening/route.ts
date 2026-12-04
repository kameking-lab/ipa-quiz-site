import { issueSignedToken, presignUrl } from "@vercel/blob";
import { billingFailure, json, optionalBillingSession, sameOrigin } from "@/lib/billing/runtime";
import { mobileEntitlement } from "@/mobile/server/entitlement";
import { mobileListeningCatalog, mobileStudyFlags } from "@/mobile/server/study-features";
import { listeningId } from "@/mobile/shared/listening";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const exam = listeningId.safeParse(new URL(request.url).searchParams.get("exam"));
  if (!exam.success) return json({ episodes: [] }, 400);
  try {
    if (!(await mobileStudyFlags()).listening) return json({ episodes: [] });
    const episodes = (await mobileListeningCatalog()).filter(episode => episode.exam === exam.data);
    return json({ episodes });
  } catch {
    return json({ episodes: [] }, 503);
  }
}

export async function POST(request: Request) {
  try { sameOrigin(request); }
  catch (error) { return billingFailure(error); }
  try {
    const id = listeningId.safeParse(new URL(request.url).searchParams.get("id"));
    if (!id.success) return json({ error: "invalid_episode" }, 400);
    if (!(await mobileStudyFlags()).listening) return json({ error: "listening_unavailable" }, 503);
    const episode = (await mobileListeningCatalog()).find(row => row.id === id.data);
    if (!episode) return json({ error: "episode_missing" }, 404);
    const sample = { url: episode.sample, full: false };
    if (episode.chapters.length <= 10) return json(sample);
    const session = await optionalBillingSession();
    const userId = session?.user?.id ?? null;
    const access = await mobileEntitlement(userId, true, session?.mobileSession ? "app" : "web");
    if (!access.entitled || !access.expiresAt) return json(sample);
    const now = Date.now();
    // Cover a complete session at 0.8×, including short pauses, within the membership period.
    const playbackWindow = Math.ceil(episode.duration / 0.8) * 1000 + 600_000;
    const validUntil = Math.min(now + playbackWindow, Date.parse(access.expiresAt));
    if (!(validUntil > now)) return json(sample);
    const pathname = `ios-audio/${episode.id}.full.m4a`;
    const signed = await issueSignedToken({ pathname, operations: ["get"], validUntil, abortSignal: AbortSignal.timeout(5000) });
    const { presignedUrl } = await presignUrl(signed, { pathname, operation: "get", access: "private" });
    return json({ url: presignedUrl, full: true });
  } catch {
    return json({ error: "listening_unavailable" }, 503);
  }
}
