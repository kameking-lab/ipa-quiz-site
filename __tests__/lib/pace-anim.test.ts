import { readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import manifest from "@/lib/home/pace-anim.generated.json";
import { PACE_MOODS, paceClips, paceMoodCycle, paceSeed, pickPaceMood, type PaceMood } from "@/lib/home/pace-anim";

const v2 = { src: "/images/home/pace-run/v2/ip.webp", frames: 8 };
const legacy = { src: "/images/home/pace-run/ip.webp", frames: 4 };

describe("progress chihuahua clips", () => {
  it("keeps the qualification's own running outfit and adds resting clips", () => {
    const clips = paceClips(v2);
    expect(clips.run).toEqual({ mood: "run", ...v2 });
    expect(clips.sleep?.src).toMatch(/^\/images\/home\/pace-anim\//);
    expect(clips.play?.src).toMatch(/^\/images\/home\/pace-anim\//);
    for (const clip of Object.values(clips)) expect(clip.frames).toBeGreaterThan(0);
  });

  it("falls back to the old sprite when no drawn run cycle exists", () => {
    const clips = paceClips(legacy);
    const drawnRun = (manifest.states as Record<string, { src: string } | undefined>).run;
    expect(clips.run?.src).toBe(drawnRun?.src ?? legacy.src);
  });

  it("ships every listed strip as a transparent row of square frames", async () => {
    const entries = [...Object.values(manifest.states), ...Object.values(manifest.fallback)] as { src: string; frames: number }[];
    expect(entries.length).toBeGreaterThan(0);
    for (const { src, frames } of entries) {
      const file = path.join("public", src.split("?")[0]);
      const meta = await sharp(readFileSync(file)).metadata();
      expect(meta, src).toMatchObject({ format: "webp", hasAlpha: true, height: manifest.frameSize, width: manifest.frameSize * frames });
    }
  });
});

describe("mood choice", () => {
  const day = { hour: 14, studiedToday: false, finished: false };

  it("sleeps at night, rests once finished and livens up after studying", () => {
    expect(paceMoodCycle({ ...day, hour: 23 }).filter(mood => mood === "sleep").length).toBeGreaterThan(2);
    expect(paceMoodCycle({ ...day, finished: true })).not.toContain("run");
    expect(paceMoodCycle({ ...day, studiedToday: true })).toEqual(expect.arrayContaining(["run", "play", "eat"]));
  });

  it("only picks clips that exist and does not repeat the previous one", () => {
    const available: PaceMood[] = ["run", "sleep", "play"];
    const seed = paceSeed("plan:2026-12-20");
    let previous: PaceMood = "run";
    for (let step = 0; step < 40; step++) {
      const next = pickPaceMood(available, day, step, seed, previous);
      expect(available).toContain(next);
      expect(next).not.toBe(previous);
      previous = next;
    }
  });

  it("is stable for the same seed and step", () => {
    const seed = paceSeed("same");
    expect(pickPaceMood(PACE_MOODS, day, 3, seed)).toBe(pickPaceMood(PACE_MOODS, day, 3, seed));
  });

  it("still has something to show when only the run cycle exists", () => {
    expect(pickPaceMood(["run"], { ...day, hour: 2 }, 0, 1, "run")).toBe("run");
  });
});
