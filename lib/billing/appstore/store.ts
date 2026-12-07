import type { SqlSession } from "../postgres-store";
import type { AppStoreNotificationRow } from "./notification";

export interface AppStoreNotificationStore {
  /** Stores the row once per notificationUUID. Returns false when it was already stored (Apple retry). */
  insert(row: AppStoreNotificationRow): Promise<boolean>;
}

const iso = (ms: number | null) => ms === null ? null : new Date(ms).toISOString();

/** Table: prisma/appstore-notification-schema.sql (applied manually, like subscription-schema.sql). */
export class PostgresAppStoreNotificationStore implements AppStoreNotificationStore {
  constructor(private db: SqlSession) {}
  async insert(r: AppStoreNotificationRow) {
    const rows = await this.db.query<{ notification_uuid: string }>(`INSERT INTO appstore_notification(
        notification_uuid,notification_type,subtype,bundle_id,environment,signed_date,
        product_id,price,currency,purchase_date,original_purchase_date,offer_type,offer_discount_type,is_trial,transaction_reason)
      VALUES($1,$2,$3,$4,$5,$6::timestamptz,$7,$8::bigint,$9,$10::timestamptz,$11::timestamptz,$12::integer,$13,$14::boolean,$15)
      ON CONFLICT (notification_uuid) DO NOTHING RETURNING notification_uuid`,
    [r.notificationUuid, r.notificationType, r.subtype, r.bundleId, r.environment, iso(r.signedDate),
      r.productId, r.price, r.currency, iso(r.purchaseDate), iso(r.originalPurchaseDate), r.offerType, r.offerDiscountType, r.isTrial, r.transactionReason]);
    return rows.length === 1;
  }
}
