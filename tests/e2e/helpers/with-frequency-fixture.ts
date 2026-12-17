import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { frequencyFixtureExam, frequencyFixtureFiles } from "./frequency-data";

// Run an explicitly supplied build/test command in a disposable test checkout.
// Both data files are restored after the command exits.
const [command, ...args] = process.argv.slice(2);
if (!command) throw new Error("Pass the build/test command for a disposable checkout");

const manifest = "data/frequency/manifest.json";
const aggregate = `data/frequency/${frequencyFixtureExam}.json`;
const originals = new Map([manifest, aggregate].map(path => [path, readFileSync(path)]));
const fixture = frequencyFixtureFiles();
try {
  writeFileSync(aggregate, fixture.bytes);
  writeFileSync(manifest, fixture.manifest);
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: { ...process.env, E2E_FREQUENCY_FIXTURE: "1" },
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  for (const [path, original] of originals) writeFileSync(path, original);
}
