import type { AppStoreNotificationRow } from "./notification";

/** Notification types that produce an owner email, with the Japanese label used in the subject. */
function eventLabel(type: string, subtype: string | null): string | null {
  switch (type) {
    case "SUBSCRIBED": return subtype === "RESUBSCRIBE" ? "再登録" : "新規";
    case "DID_RENEW": return subtype === "BILLING_RECOVERY" ? "更新 (支払い回復)" : "更新";
    case "ONE_TIME_CHARGE": return "買い切り購入";
    case "OFFER_REDEEMED": return "オファー適用";
    case "REFUND": return "【返金】";
    case "EXPIRED": return "【期限切れ】";
    case "GRACE_PERIOD_EXPIRED": return "【期限切れ (猶予期間終了)】";
    default: return null;
  }
}
const PURCHASE_TYPES = new Set(["SUBSCRIBED", "DID_RENEW", "ONE_TIME_CHARGE", "OFFER_REDEEMED"]);

function formatPrice(price: number | null, currency: string | null) {
  if (price === null || !currency) return "金額不明";
  const amount = price / 1000;
  return currency === "JPY" ? `¥${amount.toLocaleString("ja-JP")}` : `${currency} ${amount.toFixed(2)}`;
}
function formatJst(ms: number) {
  return `${new Date(ms + 9 * 3600_000).toISOString().slice(0, 16).replace("T", " ")} JST`;
}

export interface AppStoreMail { subject: string; text: string }

/** Short owner email for one verified notification, or null when this type is not mailed. No customer identifiers. */
export function composeAppStoreMail(r: AppStoreNotificationRow): AppStoreMail | null {
  const label = eventLabel(r.notificationType, r.subtype);
  if (!label) return null;
  const price = `${formatPrice(r.price, r.currency)}${r.isTrial ? " (お試し)" : ""}`;
  const at = PURCHASE_TYPES.has(r.notificationType) ? r.purchaseDate ?? r.signedDate : r.signedDate;
  const sandbox = r.environment === "Sandbox" ? "[Sandbox] " : "";
  return {
    subject: `${sandbox}${r.appName} App Store ${label} ${price}`,
    text: [
      `アプリ: ${r.appName}`,
      `商品: ${r.productId ?? "不明"}`,
      `金額: ${price}`,
      `種別: ${label} (${r.notificationType}${r.subtype ? ` / ${r.subtype}` : ""})`,
      `環境: ${r.environment}`,
      `日時: ${formatJst(at)}`,
    ].join("\n") + "\n",
  };
}

export interface MailTransport { sendMail(message: { from: string; to: string; subject: string; text: string }): Promise<unknown> }
export interface GmailTransportOptions { host: "smtp.gmail.com"; port: 465; secure: true; auth: { user: string; pass: string } }
export type TransportFactory = (options: GmailTransportOptions) => MailTransport;
/** Reads APPSTORE_NOTIFY_GMAIL_APP_PASSWORD and APPSTORE_NOTIFY_TO. */
export type MailEnv = Readonly<Record<string, string | undefined>>;

const defaultTransport: TransportFactory = options => {
  let transport: MailTransport | undefined;
  return { sendMail: async message => {
    // Loaded lazily so the webhook path never pays for nodemailer unless a mail is actually sent.
    transport ??= (await import("nodemailer")).createTransport(options);
    return transport.sendMail(message);
  } };
};

/** The class of a mail failure for logs. Never the message: SMTP errors can echo credentials. */
function errorClass(error: unknown) {
  if (!(error instanceof Error)) return "unknown";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && /^[A-Z_]{1,32}$/.test(code) ? `${error.name}:${code}` : error.name;
}

/**
 * Emails the owner (Gmail, app password) about a purchase, refund or expiration.
 * APPSTORE_NOTIFY_TO is both the Gmail login and the recipient. Silently skipped while
 * APPSTORE_NOTIFY_GMAIL_APP_PASSWORD or APPSTORE_NOTIFY_TO is unset. Never throws.
 */
export async function sendAppStoreMail(r: AppStoreNotificationRow, env: MailEnv = process.env, createTransport: TransportFactory = defaultTransport):
  Promise<"skipped" | "sent" | "failed"> {
  const pass = env.APPSTORE_NOTIFY_GMAIL_APP_PASSWORD?.replace(/\s+/g, ""), to = env.APPSTORE_NOTIFY_TO?.trim();
  if (!pass || !to) return "skipped";
  const mail = composeAppStoreMail(r);
  if (!mail) return "skipped";
  try {
    await createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: to, pass } })
      .sendMail({ from: to, to, subject: mail.subject, text: mail.text });
    return "sent";
  } catch (error) {
    console.error("[appstore-notifications] mail failed", errorClass(error));
    return "failed";
  }
}
