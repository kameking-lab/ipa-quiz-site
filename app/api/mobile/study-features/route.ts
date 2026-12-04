import { mobileListeningCatalog, mobileStudyFlags } from "@/mobile/server/study-features";

export async function GET(request: Request) {
  const flags = await mobileStudyFlags();
  const checkingInterstitial = new URL(request.url).searchParams.get("for") === "interstitial";
  // Hold the new ad format until there's an audio catalog available for this release.
  const interstitial = flags.interstitial && (!checkingInterstitial ||
    (await mobileListeningCatalog().then(episodes => episodes.length > 0).catch(() => false)));
  return Response.json({ ...flags, interstitial }, { headers: { "Cache-Control": "no-store" } });
}
