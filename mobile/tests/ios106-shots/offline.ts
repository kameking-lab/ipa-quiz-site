import { FP2_QUESTIONS } from "@/data/questions/fp2";

// The bundled catalog normally installs a native HTTP transport over window.fetch.
// Keep the isolated scene responder for this unsigned build.
export function installLocalApi() {}

// Both the free and catalog scenes mount the real bundled home. Its native
// login observer reads Keychain at startup, outside the scene's fetch handler.
export async function observeLogin() {
  return () => {};
}

export async function beginLogin() {
  throw new Error("Sign-in is unavailable during screenshot capture");
}

// An anonymous capture has no lease to refresh via CapacitorHttp.
export async function refreshDeviceRights() {}

// CachedImage must use the same bundled asset instead of downloading it via CapacitorHttp.
export async function cachedImage(src: string) {
  return src;
}

// Limit the server pages to the exams used in these scenes.
export const QUESTIONS_BY_EXAM = { fp2: FP2_QUESTIONS };
export { IP_QUESTIONS_2022_CBT_AM as ALL_QUESTIONS } from "@/data/questions/ip/by-year/2022-cbt-am";
export function getHomeDirectory() {
  return [{ featured: [{ key: "ip", name: "ITパスポート", href: "/ip" }], compact: [] }];
}
