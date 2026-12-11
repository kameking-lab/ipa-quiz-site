import { NextResponse } from "next/server";
import { getContentCounts } from "@/lib/stats/content-count";

export const runtime = "nodejs";
export const dynamic = "force-static"; // Content data changes only via deploy.

export async function GET() {
  const counts = getContentCounts();
  return NextResponse.json(counts);
}
