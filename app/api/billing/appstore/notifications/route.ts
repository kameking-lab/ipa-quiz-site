import { appStoreNotificationRuntime } from "@/lib/billing/appstore/runtime";

// App Store Server Notifications V2 for 過去問AI and パシャっと管理 (told apart by the signed bundleId).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export function POST(request: Request) {
  return appStoreNotificationRuntime()(request);
}
