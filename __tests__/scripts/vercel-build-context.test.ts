import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";

it("includes the build scripts and their required files in the Vercel build context", () => {
  const context = mkdtempSync(join(tmpdir(), "vercel-build-context-"));
  const required = [
    "scripts/vercel-migrate.mjs",
    "scripts/build-copilot-index.ts",
    "scripts/build-question-corpus.ts",
    "scripts/build-question-content-dates.ts",
    "scripts/build-ipa-archive-index.ts",
    "scripts/tsconfig.question-corpus.json",
    "docs/question-sources/ipa-archive-duplicates.json",
  ];

  try {
    for (const path of required) expect(existsSync(path), path).toBe(true);
    copyFileSync(".vercelignore", join(context, ".gitignore"));
    execFileSync("git", ["init", "--quiet", "--template=", context]);
    const result = spawnSync("git", [
      "-C", context, "-c", "core.excludesFile=",
      "check-ignore", "--no-index", "--", ...required,
    ], { encoding: "utf8" });

    expect(result.error).toBeUndefined();
    expect(result.status, result.stderr || result.stdout).toBe(1);
  } finally {
    rmSync(context, { recursive: true, force: true });
  }
});
