import type { Metadata } from "next";
import Link from "@/components/navigation/IntentLink";
import { monthlyConfig } from "@/lib/billing/subscription/config";
import { examSignupState } from "@/lib/billing/subscription/exam-signups";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "試験日終了プランの受付", robots: { index: false, follow: false } };

export default async function BillingSignupsPage() {
  let state: Awaited<ReturnType<typeof examSignupState>> = "unavailable";
  try { state = await examSignupState(monthlyConfig()); } catch { /* Billing is unconfigured. */ }
  return <main className="mx-auto max-w-xl space-y-4 px-4 py-8">
    <Link href="/admin" className="underline">管理ダッシュボード</Link>
    <h1 className="text-2xl font-bold">試験日終了プランの受付</h1>
    <p role="status">{state === "open" ? "受付中" : state === "paused" ? "受付休止中" : "状態を取得できません。新規受付は止まっています。"}</p>
    <p>切り替えは新規申込に適用されます。申込済みの契約と毎月更新の受付は続きます。</p>
    <form action="/admin/billing-signups/change" method="post">
      <button type="submit" name="state" value={state === "paused" ? "open" : "paused"}
        className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-primary-foreground">
        {state === "paused" ? "新規受付を再開する" : "新規受付を止める"}
      </button>
    </form>
  </main>;
}
