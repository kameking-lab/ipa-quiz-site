import { PRACTICE_PAYWALL_VERSION, readLimitSource } from "@/lib/billing/paywall";
import MonthlyPage from "./MonthlyPage";

/** The adopted monthly offer remains visible independently of sales flags. */
export default async function BillingPage({ searchParams }: { searchParams: Promise<{ returnTo?: string | string[]; from?: string; paywall_version?: string }> }) {
  const { returnTo, from, paywall_version } = await searchParams;
  return MonthlyPage({ fromLimit: readLimitSource(from, paywall_version) === PRACTICE_PAYWALL_VERSION, returnTo: typeof returnTo === "string" ? returnTo : undefined });
}
