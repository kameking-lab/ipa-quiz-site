import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { frequencyFixtureExam, frequencyFixtureFiles } from "./frequency-data";

// Run an explicitly supplied build/test command in a disposable test checkout.
// Both files and the flag are restored after the command exits.
const [command, ...args] = process.argv.slice(2);
if (!command) throw new Error("Pass the build/test command for a disposable checkout");

const flag = "lib/frequency/config.ts";
const manifest = "data/frequency/manifest.json";
const aggregate = `data/frequency/${frequencyFixtureExam}.json`;
const originals = new Map([flag, manifest, aggregate].map(path => [path, readFileSync(path)]));
const disabled = "export const FREQUENCY_PUBLIC = false;";
const config = originals.get(flag)!.toString("utf8");
if (!config.includes(disabled)) {
  throw new Error("The fixture requires the disabled source flag");
}

const fixture = frequencyFixtureFiles();
try {
  writeFileSync(aggregate, fixture.bytes);
  writeFileSync(manifest, fixture.manifest);
  writeFileSync(flag, config.replace(disabled, "export const FREQUENCY_PUBLIC = true;"));
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: { ...process.env, E2E_FREQUENCY_FIXTURE: "1" },
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  for (const [path, original] of originals) writeFileSync(path, original);
}
