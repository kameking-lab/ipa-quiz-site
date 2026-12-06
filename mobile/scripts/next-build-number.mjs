import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

// iOS 1.0.4 build 24 was submitted to App Review. Require an ASC result at least that recent.
export const LAST_KNOWN_UPLOADED_BUILD = 24;

export function nextBuildNumber(latest) {
  const value = latest?.trim();
  if (!value || !/^\d+$/.test(value)) throw new Error("A numeric latest TestFlight build number is required.");
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < LAST_KNOWN_UPLOADED_BUILD || !Number.isSafeInteger(number + 1)) {
    throw new Error("Latest TestFlight build number is stale or out of range; build stopped.");
  }
  return number + 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { console.log(nextBuildNumber(process.argv[2])); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
