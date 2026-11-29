import { describe, expect, it } from "vitest";
import { homeSceneForHour, isStudyRoomSleepTime, nextStudyRoomSleepBoundary } from "@/lib/home/home-scene";

describe("home landscape by local hour", () => {
  it.each([
    ["night", [0, 1, 2, 3, 4, 19, 20, 21, 22, 23]],
    ["morning", [5, 6, 7, 8, 9]],
    ["day", [10, 11, 12, 13, 14, 15]],
    ["evening", [16, 17, 18]],
  ] as const)("uses %s for every hour in its interval", (scene, hours) => {
    for (const hour of hours) expect(homeSceneForHour(hour)).toBe(scene);
  });
});

describe("study-room bedtime in Japan time", () => {
  const at = (iso: string) => Date.parse(iso);
  it("sleeps from 23:00 to 05:00 JST, later than the 19:00 night landscape", () => {
    expect(isStudyRoomSleepTime(at("2026-11-21T19:00:00+09:00"))).toBe(false);
    expect(isStudyRoomSleepTime(at("2026-11-21T22:59:59.999+09:00"))).toBe(false);
    expect(isStudyRoomSleepTime(at("2026-11-21T23:00:00+09:00"))).toBe(true);
    expect(isStudyRoomSleepTime(at("2026-11-22T00:30:00+09:00"))).toBe(true);
    expect(isStudyRoomSleepTime(at("2026-11-22T04:59:59.999+09:00"))).toBe(true);
    expect(isStudyRoomSleepTime(at("2026-11-22T05:00:00+09:00"))).toBe(false);
    // The viewer's own time zone does not matter.
    expect(isStudyRoomSleepTime(at("2026-11-21T14:30:00Z"))).toBe(true);
  });

  it("schedules the next 23:00 or 05:00 JST boundary", () => {
    expect(nextStudyRoomSleepBoundary(at("2026-11-21T12:00:00+09:00"))).toBe(at("2026-11-21T23:00:00+09:00"));
    expect(nextStudyRoomSleepBoundary(at("2026-11-21T23:00:00+09:00"))).toBe(at("2026-11-22T05:00:00+09:00"));
    expect(nextStudyRoomSleepBoundary(at("2026-11-22T02:00:00+09:00"))).toBe(at("2026-11-22T05:00:00+09:00"));
    expect(nextStudyRoomSleepBoundary(at("2026-11-22T04:59:59+09:00"))).toBe(at("2026-11-22T05:00:00+09:00"));
    expect(nextStudyRoomSleepBoundary(at("2026-11-22T05:00:00+09:00"))).toBe(at("2026-11-22T23:00:00+09:00"));
  });
});
