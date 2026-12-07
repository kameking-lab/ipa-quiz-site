import {
  Environment, SignedDataVerifier,
  type JWSTransactionDecodedPayload, type ResponseBodyV2DecodedPayload,
} from "@apple/app-store-server-library";

/** Apps whose App Store Server Notifications V2 point at this endpoint. Bundle ID and Apple ID are public. */
export interface AppStoreApp { bundleId: string; appAppleId: number; name: string }
export const APP_STORE_APPS: readonly AppStoreApp[] = Object.freeze([
  { bundleId: "jp.kakomon-ai.app", appAppleId: 6830358918, name: "過去問AI" },
  { bundleId: "com.kamekinglab.printapp", appAppleId: 6759537402, name: "パシャっと管理" },
]);

export type AppStoreEnvironment = "Production" | "Sandbox";
export interface VerifiedAppStoreNotification {
  app: AppStoreApp;
  environment: AppStoreEnvironment;
  payload: ResponseBodyV2DecodedPayload;
  transaction: JWSTransactionDecodedPayload | null;
}

/** Any input that is not a verified Apple-signed notification for one of our apps. Maps to HTTP 400. */
export class AppStoreVerificationError extends Error {
  constructor(public readonly reason: string) { super(`appstore_unverified:${reason}`); this.name = "AppStoreVerificationError"; }
}

function decodeSegment(jws: string): Record<string, unknown> | null {
  const parts = jws.split(".");
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const value: unknown = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch { return null; }
}

/**
 * Reads bundleId/environment BEFORE verification, only to pick which verifier to run.
 * The verifier then re-checks both against the signed content, so this hint is never trusted on its own.
 */
function routingHint(jws: string): { bundleId: unknown; environment: unknown } | null {
  const body = decodeSegment(jws);
  if (!body) return null;
  for (const key of ["data", "summary", "appData"] as const) {
    const part = body[key];
    if (part && typeof part === "object") {
      const p = part as Record<string, unknown>;
      return { bundleId: p.bundleId, environment: p.environment };
    }
  }
  return null;
}

/**
 * Verifies signedPayload with Apple's official library: x5c chain to the trusted root, Apple's OID markers
 * (leaf 1.2.840.113635.100.6.11.1, intermediate 1.2.840.113635.100.6.2.1), certificate validity at signedDate,
 * the ES256 signature, the bundle ID, the Apple ID (Production) and the environment.
 * Online OCSP checks are off: they would add an outbound call per notification and are not needed for integrity.
 * `roots` is the test seam; production always uses the embedded Apple Root CA - G3.
 */
export class AppStoreNotificationVerifier {
  private verifiers = new Map<string, SignedDataVerifier>();
  constructor(private roots: Buffer[], private apps: readonly AppStoreApp[] = APP_STORE_APPS) {
    if (!roots.length) throw new Error("No App Store root certificates");
  }
  private verifier(app: AppStoreApp, environment: AppStoreEnvironment) {
    const key = `${app.bundleId}|${environment}`;
    let verifier = this.verifiers.get(key);
    if (!verifier) {
      verifier = new SignedDataVerifier(this.roots, false,
        environment === "Production" ? Environment.PRODUCTION : Environment.SANDBOX, app.bundleId, app.appAppleId);
      this.verifiers.set(key, verifier);
    }
    return verifier;
  }
  async verify(signedPayload: string): Promise<VerifiedAppStoreNotification> {
    const hint = routingHint(signedPayload);
    if (!hint) throw new AppStoreVerificationError("malformed");
    const app = this.apps.find(a => a.bundleId === hint.bundleId);
    if (!app) throw new AppStoreVerificationError("unknown_app");
    // Xcode / LocalTesting data is unsigned by design and must never be accepted here.
    if (hint.environment !== "Production" && hint.environment !== "Sandbox") throw new AppStoreVerificationError("environment");
    const environment: AppStoreEnvironment = hint.environment;
    const verifier = this.verifier(app, environment);
    let payload: ResponseBodyV2DecodedPayload;
    try { payload = await verifier.verifyAndDecodeNotification(signedPayload); } catch { throw new AppStoreVerificationError("signature"); }
    const signedTransaction = payload.data?.signedTransactionInfo;
    let transaction: JWSTransactionDecodedPayload | null = null;
    if (signedTransaction !== undefined) {
      try { transaction = await verifier.verifyAndDecodeTransaction(signedTransaction); } catch { throw new AppStoreVerificationError("transaction_signature"); }
    }
    return { app, environment, payload, transaction };
  }
}
