import { NextResponse } from "next/server";
import { fetchDeploymentStatus, type DeploymentStatusData } from "@/lib/admin/deployment-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const headers = { "Cache-Control": "private, no-store" };

export async function GET(): Promise<NextResponse<DeploymentStatusData | { error: string }>> {
  try {
    const data = await fetchDeploymentStatus();
    return NextResponse.json(data, { headers });
  } catch {
    return NextResponse.json({ error: "status_unavailable" }, { status: 500, headers });
  }
}
