import { aiQuotaEnabled } from "@/lib/ai/access-config";
import { billingConfig } from "@/lib/billing/config";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { BillingError, jstDay } from "@/lib/billing/domain";
import { guestClaimPreview, guestQuotaReached, guestRealm, readGuestCookie } from "@/lib/billing/guest-practice";
import { practiceGateEnabled } from "@/lib/billing/practice-access";
import { billingFailure, json, optionalBillingSession } from "@/lib/billing/runtime";
import { studyMembership } from "@/lib/billing/study-membership";
import { monthlyConfig, monthlySelected } from "@/lib/billing/subscription/config";
import { NATIVE_HEADER } from "@/mobile/shared/contracts";

export const runtime = "nodejs";

/** Rechecks the daily limit without loading a question or granting access to it. */
export async function GET(request: Request) {
  try {
    const native = request.headers.get(NATIVE_HEADER) === "ios";
    if (!native && !practiceGateEnabled()) return json({ limited: false });
    const session = await optionalBillingSession();
    const userId = session?.user?.id;
    if (!userId && strictContentGateEnabled()) throw new BillingError("sign_in_required", 401);
    const membership = userId ? await studyMembership(userId, aiQuotaEnabled(), native && session?.mobileSession ? "app" : "web") : null;
    if (membership && membership.source !== "free") return json({ limited: false });
    const config = monthlySelected() ? monthlyConfig() : billingConfig();
    const realm = guestRealm(config.mode, config.sourceInstance);
    const now = Date.now();
    const guest = readGuestCookie(request, realm, now);
    if (!userId || !membership) {
      return json({ limited: guest ? await guestQuotaReached(realm, guest, config.freeDaily, now, request) : false });
    }
    const guestIds = guest ? await guestClaimPreview(realm, guest, userId, config.freeDaily, now) : [];
    return json({ limited: await membership.service.practiceQuotaReached(userId, jstDay(new Date(now)), guestIds) });
  } catch (error) {
    return billingFailure(error);
  }
}
