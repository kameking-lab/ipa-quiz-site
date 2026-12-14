import "server-only";
import { billingConfig } from "@/lib/billing/config";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { jstDay } from "@/lib/billing/domain";
import { guestGrantedIds, guestRealm } from "@/lib/billing/guest-practice";
import type { PracticeAccess } from "@/lib/billing/practice-contract";
import { isPublicPracticeSample } from "@/lib/billing/sample";
import { monthlyConfig, monthlySelected } from "@/lib/billing/subscription/config";
import { NATIVE_HEADER } from "@/mobile/shared/contracts";

/** 同じ利用者の当日分を一度だけ読む。候補に対して grant や claim を呼ばない。 */
async function accountQuestionIds(userId: string, day: string): Promise<string[]> {
  if (monthlySelected()) {
    const { monthlyRuntime } = await import("@/lib/billing/subscription/runtime");
    const { store, config } = monthlyRuntime();
    return store.transaction(userId, config.mode, config.sourceInstance,
      async account => account.grants[day] ?? [], true);
  }
  const { billingRuntime } = await import("@/lib/billing/runtime");
  const { store, config } = billingRuntime();
  if (config.mode === "off") return [];
  return store.transaction(userId, config.mode, async tx => await tx.user() ? tx.grants(day) : []);
}

async function existingQuestionIds(request: Request, access: PracticeAccess, strict: boolean) {
  const now = Date.now();
  const day = jstDay(new Date(now));
  const userId = access.kind === "guest" ? null : await (await import("@/lib/billing/runtime")).optionalBillingIdentity();
  if (!userId) {
    if (access.kind === "trial" || strict) return [];
    const config = monthlySelected() ? monthlyConfig() : billingConfig();
    return guestGrantedIds(request, guestRealm(config.mode, config.sourceInstance), now);
  }

  const ids = await accountQuestionIds(userId, day);
  // 特典は通常枠の上限到達後のみ。ゲスト履歴の確認不能時は remaining が null になる。
  if (!strict && process.env.FEEDBACK_UNLOCK_ENABLED === "true" &&
      (access.kind === "sample" || access.remaining === 0 || access.feedbackBonus)) {
    try {
      const { feedbackStore } = await import("@/lib/feedback/unlock-runtime");
      return [...ids, ...await feedbackStore().grantedIds(userId, day)];
    } catch {
      // 特典の確認失敗は、確認済みの通常枠に影響させない。
    }
  }
  return ids;
}

/** 現在の問題で確認した閲覧範囲を使う。AIの利用区分から教材の権限を推測しない。 */
export async function relatedQuestionAccess(request: Request, grant: Response | null): Promise<(id: string) => boolean> {
  if (grant === null) return () => true;
  const strict = strictContentGateEnabled();
  const native = request.headers.get(NATIVE_HEADER) === "ios";
  const isSample = (id: string) => isPublicPracticeSample(id, strict, native);
  try {
    const { access, question }: { access: PracticeAccess; question?: { id: string } } = await grant.json();
    if (!grant.ok) return () => false;
    if (access.kind === "pass") return () => true;
    if (access.kind !== "trial" && access.kind !== "guest" &&
        !(access.kind === "sample" && question && isSample(question.id))) return () => false;

    // サンプルを開いている場合、それだけでは他の問題の閲覧権を証明しない。
    const ids = new Set(await existingQuestionIds(request, access, strict).catch(() => []));
    return id => isSample(id) || ids.has(id);
  } catch {
    return () => false;
  }
}
