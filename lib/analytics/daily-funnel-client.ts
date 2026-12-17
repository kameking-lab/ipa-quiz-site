import { track } from "@vercel/analytics";
import { jstDay } from "@/lib/billing/domain";
import { trackEvent, type AnalyticsEvent } from "./events";

type DailyFunnelEvent = "first_answer" | "free_limit_reached" | "monthly_offer_viewed" | "checkout_started";
const prefix = "kakomon-ai:analytics-daily:";

/** Share the daily marker across same-origin tabs, without sending an identifier. */
export async function trackDailyFunnel(event: DailyFunnelEvent | Extract<AnalyticsEvent, { name: "checkout_started" }>): Promise<void> {
  if (typeof window === "undefined") return;
  const day = jstDay(new Date());
  const key = prefix + (typeof event === "string" ? event : event.name);
  const send = () => {
    if (localStorage.getItem(key) === day) return;
    localStorage.setItem(key, day);
    if (typeof event === "string") track(event);
    else trackEvent(event);
  };
  try {
    if (navigator.locks?.request) await navigator.locks.request(key, send);
    else send();
  } catch { /* Optional measurement must not affect the flow. */ }
}
