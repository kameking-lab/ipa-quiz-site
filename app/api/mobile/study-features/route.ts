import { mobileStudyFlags } from "@/mobile/server/study-features";

export async function GET() {
  return Response.json(await mobileStudyFlags(), { headers: { "Cache-Control": "no-store" } });
}
