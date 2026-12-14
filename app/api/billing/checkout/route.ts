import { z } from "zod";
import { billingFailure, billingIdentity, billingRuntime, json, sameOrigin } from "@/lib/billing/runtime";
import { checkoutEmail } from "@/lib/billing/checkout-email";
import { examFullMonthEnabled, monthlySelected } from "@/lib/billing/subscription/config";
import { assertExamSignupsOpen } from "@/lib/billing/subscription/exam-signups";
import { appStorePurchaseCheck } from "@/mobile/server/revenuecat";
import { mobileConfig } from "@/mobile/server/config";
import { BillingError } from "@/lib/billing/domain";
import { recordFunnel, saveOrderAttribution } from "@/lib/billing/funnel";
import { requestAttribution } from "@/lib/billing/attribution";
import { conversionChannel, recordConversion, saveConversionChannel } from "@/lib/billing/conversion";
import { assertNoDuplicatePurchase } from "@/lib/billing/duplicate-purchase-runtime";
import { examEndTimestamp, firstCheckoutExamDate } from "@/lib/billing/exam-end";
import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    const userId = await billingIdentity();
    const parsed = z.object({ terms: z.string().length(64), renewal: z.enum(["exam", "monthly"]).optional(),
      examDate: z.string().length(10).nullish(), returnTo: z.string().max(8192).nullish(),
      exam: z.enum(ALL_QUIZ_EXAM_CODES).nullish(), quoteStart: z.number().int().positive().optional() }).strict().safeParse(await request.json().catch(() => null));
    if (!parsed.success) throw new BillingError("invalid_request", 400);
    const { terms, renewal, examDate, exam, returnTo, quoteStart } = parsed.data;
    let result: { orderId: string; url: string };
    if (monthlySelected()) {
      // Only an explicit choice may start a subscription without an end date.
      if (renewal === "monthly" ? examDate || exam || quoteStart : !examDate)
        throw new BillingError("invalid_renewal", 400);
      const { config, service, provider } = (await import("@/lib/billing/subscription/runtime")).monthlyRuntime(true);
      if (examDate) await assertExamSignupsOpen(config);
      const examEndAt = examDate ? examEndTimestamp(examDate, new Date(), config.examFullMonth) : null;
      if (examDate && !examEndAt) throw new BillingError("invalid_exam_date", 400);
      await assertNoDuplicatePurchase(userId);
      // Check for duplicate purchases in the same payment environment as this checkout.
      const purchaseRealm = mobileConfig().enabled ? config.mode : undefined;
      result = await service.checkout(userId, terms, provider, await checkoutEmail(), async orderId => {
        const channel = conversionChannel(request);
        await saveConversionChannel(orderId, channel);
        await recordConversion("checkout_created", channel, orderId);
      }, memberId => appStorePurchaseCheck(memberId, memberId === userId ? undefined : "duplicate_purchase", purchaseRealm),
      examEndAt ?? undefined, exam ?? undefined, returnTo, { quoteStart, beforeCreate: examDate ? () => assertExamSignupsOpen(config) : undefined });
      if ("recovered" in result) return json(result);
    } else {
      if (renewal !== undefined) throw new BillingError("invalid_request", 400);
      await appStorePurchaseCheck(userId);
      const { service, provider } = billingRuntime();
      result = await service.checkout(userId, terms, provider);
    }
    // Awaited: the function is frozen once the response is sent.
    const attribution = requestAttribution(request);
    if (attribution) {
      await saveOrderAttribution(result.orderId, attribution);
      await recordFunnel("checkout_started", `user:${userId}`, Date.now(), attribution);
    } else await recordFunnel("checkout_started", `user:${userId}`);
    return json(result);
  } catch (error) {
    if (error instanceof BillingError && error.code === "invalid_exam_date") {
      const now = new Date();
      return json({ error: error.code, firstExamDate: firstCheckoutExamDate(now, examFullMonthEnabled()), quotedAt: now.toISOString() }, 400);
    }
    if (error instanceof BillingError && error.code === "exam_quote_changed")
      return json({ error: error.code, quotedAt: new Date().toISOString() }, 409);
    return billingFailure(error);
  }
}

export async function DELETE(request: Request) {
  try {
    sameOrigin(request);
    const userId = await billingIdentity();
    const body: unknown = await request.json().catch(() => null);
    const parsed = z.object({ orderId: z.uuid() }).strict().safeParse(body);
    if (!parsed.success) throw new BillingError("invalid_request", 400);
    if (monthlySelected()) {
      const { service, provider } = (await import("@/lib/billing/subscription/runtime")).monthlyRuntime();
      await service.cancelCheckout(userId, parsed.data.orderId, provider);
    }
    return json({ closed: true });
  } catch (error) { return billingFailure(error); }
}
