import { readNotificationBytes } from "../readNotificationBytes";
import { notificationRow, type AppStoreNotificationRow } from "./notification";
import type { AppStoreNotificationStore } from "./store";
import { AppStoreVerificationError, type AppStoreNotificationVerifier } from "./verify";

export { MAX_NOTIFICATION_BYTES } from "../readNotificationBytes";

export interface AppStoreHandlerDeps {
  verifier: Pick<AppStoreNotificationVerifier, "verify">;
  /** Resolved only after verification, so unsigned requests never touch the database. */
  store: () => AppStoreNotificationStore;
  /** Runs after the response (Next `after`). Failures here must not affect the 200 already decided. */
  defer: (task: () => Promise<unknown>) => void;
  notify: (row: AppStoreNotificationRow) => Promise<unknown>;
}

function reply(body: unknown, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}

/**
 * App Store Server Notifications V2 receiver.
 * 400: not a verified Apple notification for one of our apps (nothing stored).
 * 413: notification exceeds the byte limit.
 * 200: stored, or already stored (Apple retries reuse notificationUUID).
 * 503: storage unavailable, so Apple retries later.
 */
export function appStoreNotificationHandler(deps: AppStoreHandlerDeps) {
  return async function POST(request: Request): Promise<Response> {
    let row: AppStoreNotificationRow;
    try {
      const raw = await readNotificationBytes(request);
      if (raw === null) return reply({ error: "too_large" }, 413);
      let body: unknown;
      try { body = JSON.parse(new TextDecoder().decode(raw)); } catch { throw new AppStoreVerificationError("json"); }
      const signedPayload = body && typeof body === "object" ? (body as { signedPayload?: unknown }).signedPayload : undefined;
      if (typeof signedPayload !== "string" || !signedPayload) throw new AppStoreVerificationError("missing_payload");
      row = notificationRow(await deps.verifier.verify(signedPayload));
    } catch (error) {
      if (error instanceof AppStoreVerificationError) {
        console.warn("[appstore-notifications] rejected", error.reason);
        return reply({ error: "invalid_notification" }, 400);
      }
      console.error("[appstore-notifications] verification unavailable", error instanceof Error ? error.name : "unknown");
      return reply({ error: "unavailable" }, 503);
    }
    let stored: boolean;
    try { stored = await deps.store().insert(row); } catch (error) {
      console.error("[appstore-notifications] store failed", error instanceof Error ? error.name : "unknown");
      return reply({ error: "unavailable" }, 503);
    }
    if (stored) {
      deps.defer(async () => {
        try { await deps.notify(row); } catch (error) {
          console.error("[appstore-notifications] notify failed", error instanceof Error ? error.name : "unknown");
        }
      });
    }
    return reply({ received: true, duplicate: !stored }, 200);
  };
}
