import { checkAbort } from "./abort";
import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";
import { deviceProtection } from "./device-protection";

const PENDING = "kakomon:auth-pkce:v1";
const RETURNED = "kakomon:auth-return:v1";
const LIFETIME = 600_000;

export interface PendingLogin {
  verifier: string;
  state: string;
  returnTo: string;
  createdAt: number;
  returned?: string;
}

let queue: Promise<unknown> = Promise.resolve();
let expiry: ReturnType<typeof setTimeout> | undefined;
let session = new AbortController();

// Serialize migration, handoff and consumption across appUrlOpen and cold launch.
export function withLogin<T>(fn: (signal: AbortSignal) => Promise<T>) {
  const { signal } = session;
  const result = queue.then(() => {
    checkAbort(signal);
    return fn(signal);
  });
  queue = result.catch(() => {});
  return result;
}

export function clearLogin() {
  session.abort();
  session = new AbortController();
  return withLogin(eraseLogin);
}

async function removeLegacy() {
  const results = await Promise.allSettled([Preferences.remove({ key: PENDING }), Preferences.remove({ key: RETURNED })]);
  for (const result of results) if (result.status === "rejected") throw result.reason;
}

export function hasLoginStorage() {
  return Capacitor.isNativePlatform() && Capacitor.isPluginAvailable("DeviceProtection");
}

export async function eraseLogin() {
  clearTimeout(expiry);
  const results = await Promise.allSettled([
    removeLegacy(),
    hasLoginStorage() ? deviceProtection().clearLogin() : Promise.resolve(),
  ]);
  for (const result of results) if (result.status === "rejected") throw result.reason;
}

export function safeReturnTo(path: unknown): string {
  if (typeof path !== "string" || !/^\/(?![\\/])/.test(path) || /[\r\n\t]/.test(path)) return "/";
  return path;
}

function validReturn(url: unknown, state: string): url is string {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "kakomonai:" && parsed.hostname === "auth" &&
      parsed.searchParams.get("state") === state && /^[\w-]{43}$/.test(parsed.searchParams.get("code") ?? "");
  } catch { return false; }
}

function scheduleExpiry(createdAt: number) {
  clearTimeout(expiry);
  expiry = setTimeout(() => {
    // Re-read before deletion in case another WebView started a new login.
    void withLogin(() => readLogin()).catch(() => {});
  }, Math.max(0, createdAt + LIFETIME - Date.now()));
}

export async function saveLogin(pending: PendingLogin) {
  // One Keychain item commits both halves. A failed write or readback leaves
  // the previous version's only recoverable copy intact.
  const value = JSON.stringify(pending);
  await deviceProtection().setLogin({ value });
  if ((await deviceProtection().getLogin()).value !== value) throw new Error("ログイン情報を保存できませんでした。");
  scheduleExpiry(pending.createdAt);
  await removeLegacy();
}

function parseLogin(raw: string | null | undefined, now: number): PendingLogin | null {
  if (!raw) return null;
  let data: PendingLogin;
  try { data = JSON.parse(raw); } catch { return null; }
  if (!data || typeof data.verifier !== "string" || !/^[\w-]{43}$/.test(data.verifier) ||
      typeof data.state !== "string" || !/^[\w-]{43}$/.test(data.state) ||
      !Number.isSafeInteger(data.createdAt) || data.createdAt > now || now - data.createdAt >= LIFETIME) return null;
  return data;
}

export async function readLogin(reportExpiry = false): Promise<PendingLogin | null> {
  const available = hasLoginStorage();
  // An unavailable Keychain must not be confused with a missing or malformed item.
  const secure = available ? (await deviceProtection().getLogin()).value : undefined;
  const legacy = (await Preferences.get({ key: PENDING })).value;
  if (secure == null && legacy == null) {
    await Preferences.remove({ key: RETURNED });
    return null;
  }
  const now = Date.now();
  const current = parseLogin(secure, now);
  const previous = parseLogin(legacy, now);
  const data = current && (!previous || current.createdAt >= previous.createdAt) ? current : previous;
  if (!data) {
    await eraseLogin();
    if (reportExpiry) throw new Error("ログインの有効時間（10分）を過ぎました。もう一度ログインしてください。");
    return null;
  }
  scheduleExpiry(data.createdAt);
  if (!available) return null; // Older app shell. Never consume a plaintext verifier.
  const { verifier, state, createdAt } = data;
  const pending: PendingLogin = { verifier, state, createdAt, returnTo: safeReturnTo(data.returnTo) };
  if (data === current && validReturn(data.returned, state)) pending.returned = data.returned;
  else if (previous?.state === state && previous.verifier === verifier) {
    const returned = (await Preferences.get({ key: RETURNED })).value;
    if (validReturn(returned, state)) pending.returned = returned;
  }
  if (data !== current || data.returned !== pending.returned || data.returnTo !== pending.returnTo) {
    await saveLogin(pending);
  } else {
    // A previous migration may have stopped between commit and cleanup.
    await removeLegacy();
  }
  return pending;
}
