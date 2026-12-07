import type { AppStoreEnvironment, VerifiedAppStoreNotification } from "./verify";
import { AppStoreVerificationError } from "./verify";

/**
 * The only fields kept from a notification. Deliberately excludes appAccountToken, originalTransactionId,
 * transactionId, webOrderLineItemId and any other per-customer identifier.
 */
export interface AppStoreNotificationRow {
  notificationUuid: string;
  notificationType: string;
  subtype: string | null;
  bundleId: string;
  appName: string;
  environment: AppStoreEnvironment;
  signedDate: number;
  productId: string | null;
  /** Milliunits of `currency` (Apple's `price`). */
  price: number | null;
  currency: string | null;
  purchaseDate: number | null;
  originalPurchaseDate: number | null;
  offerType: number | null;
  offerDiscountType: string | null;
  isTrial: boolean;
  transactionReason: string | null;
}

const UUID = /^[0-9a-fA-F-]{16,64}$/;
const TOKEN = /^[A-Za-z0-9_.-]{1,128}$/;
const token = (value: unknown) => typeof value === "string" && TOKEN.test(value) ? value : null;
const integer = (value: unknown) => typeof value === "number" && Number.isSafeInteger(value) ? value : null;
const time = (value: unknown) => { const n = integer(value); return n !== null && n > 0 ? n : null; };

export function notificationRow({ app, environment, payload, transaction }: VerifiedAppStoreNotification): AppStoreNotificationRow {
  const notificationUuid = typeof payload.notificationUUID === "string" && UUID.test(payload.notificationUUID) ? payload.notificationUUID : null;
  const notificationType = token(payload.notificationType);
  const signedDate = time(payload.signedDate);
  if (!notificationUuid || !notificationType || signedDate === null) throw new AppStoreVerificationError("fields");
  const offerDiscountType = token(transaction?.offerDiscountType);
  const currency = typeof transaction?.currency === "string" && /^[A-Z]{3}$/.test(transaction.currency) ? transaction.currency : null;
  return {
    notificationUuid, notificationType, subtype: token(payload.subtype), bundleId: app.bundleId, appName: app.name, environment, signedDate,
    productId: token(transaction?.productId), price: integer(transaction?.price), currency,
    purchaseDate: time(transaction?.purchaseDate), originalPurchaseDate: time(transaction?.originalPurchaseDate),
    offerType: integer(transaction?.offerType), offerDiscountType, isTrial: offerDiscountType === "FREE_TRIAL",
    transactionReason: token(transaction?.transactionReason),
  };
}
