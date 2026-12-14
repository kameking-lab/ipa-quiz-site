import assert from "node:assert/strict";
import { test } from "node:test";
import { nextBuildNumber } from "./next-build-number.mjs";

test("an uploaded build is followed by a distinct larger number", () => {
  assert.equal(nextBuildNumber("25"), 26);
  assert.equal(nextBuildNumber("37\n"), 38);
  assert.equal(nextBuildNumber("00025"), 26);
});

test("an empty, stale, malformed or overflowing ASC response stops the build", () => {
  for (const value of [undefined, "", "\n", "0", "24", "-1", "25.0", "25 extra", "NaN", "9007199254740991"]) {
    assert.throws(() => nextBuildNumber(value));
  }
});
