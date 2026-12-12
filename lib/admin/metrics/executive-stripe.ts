import "server-only";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { recordStripeMetric } from "./executive-kv";
import { qualificationFromReturn } from "./executive-qualification";

const seconds = z.number().int().positive().max(4_102_444_800);
const paid = z.object({
  id: z.string().startsWith("in_"), livemode: z.literal(true), status: z.literal("paid"),
  currency: z.literal("jpy"), amount_paid: z.number().int().positive(),
  status_transitions: z.object({ paid_at: seconds }),
});
const trial = z.object({
  id: z.string().startsWith("sub_"), livemode: z.literal(true), status: z.literal("trialing"),
  trial_start: seconds, trial_end: seconds,
}).refine(row => row.trial_end > row.trial_start);
const eventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("invoice.paid"), data: z.object({ object: paid }) }),
  z.object({ type: z.literal("customer.subscription.created"), data: z.object({ object: trial }) }),
]);

/** Called only after the existing live webhook has verified and processed the event. */
export async function observeStripeMetric(source: string, event: unknown) {
  const parsed = eventSchema.safeParse(event);
  if (!parsed.success || !process.env.DATABASE_URL) return;
  const observed = parsed.data;
  const purchase = observed.type === "invoice.paid";
  const id = observed.data.object.id;
  const amount = purchase ? observed.data.object.amount_paid : 0;
  const occurred = (purchase ? observed.data.object.status_transitions.paid_at : observed.data.object.trial_start) * 1000;
  try {
    const [row] = await prisma.$queryRaw<{ returnTo: string | null; exam: string | null }[]>`
      SELECT signup.value->>'returnTo' AS "returnTo", signup.value->>'exam' AS exam
      FROM billing_subscription_identity AS identity
      JOIN billing_subscription_account AS account USING (user_id, mode, source_instance)
      CROSS JOIN LATERAL (SELECT account.payload->'invoices'->${id}::text AS value) AS invoice
      CROSS JOIN LATERAL (
        SELECT account.payload->'contracts'->(CASE WHEN ${purchase} THEN invoice.value->>'subscriptionId' ELSE ${id}::text END) AS value
      ) AS contract
      CROSS JOIN LATERAL (SELECT account.payload->'signups'->(contract.value->>'signupId') AS value) AS signup
      WHERE identity.source_instance = ${source} AND identity.mode = 'stripe-live' AND identity.provider_id = ${id}
        AND identity.kind = ${purchase ? "invoice" : "subscription"}
        AND signup.value->>'state' = 'attached'
        AND CASE WHEN ${purchase} THEN
          invoice.value->>'paid' = 'true' AND
          (SELECT SUM((allocation->>'amount')::bigint)
            FROM jsonb_array_elements(invoice.value->'payments') AS allocation) = ${amount}
        ELSE (signup.value->>'trialDays')::integer > 0
          AND contract.value->>'trialRevoked' IS DISTINCT FROM 'true' END`;
    if (!row) return;
    await recordStripeMetric(source, id, occurred, {
      qualification: qualificationFromReturn(row.returnTo, row.exam),
      kind: purchase ? "payment" : "trial",
      amount,
    });
  } catch {
    console.warn("[executive-metrics] Stripe measurement unavailable");
  }
}
