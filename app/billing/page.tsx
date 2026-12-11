import { readLimitSource } from "@/lib/billing/paywall";
import MonthlyPage from "./MonthlyPage";

/** The adopted monthly offer remains visible independently of sales flags. */
export default async function BillingPage({ searchParams }: { searchParams: Promise<{ returnTo?: string | string[]; from?: string; paywall_version?: string }> }) {
  const { returnTo, from, paywall_version } = await searchParams;
  return MonthlyPage({ limitSource: readLimitSource(from, paywall_version), returnTo: typeof returnTo === "string" ? returnTo : undefined });
}
