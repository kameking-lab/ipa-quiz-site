export function homeSceneForHour(hour: number) {
  if (hour >= 19 || hour < 5) return "night";
  if (hour >= 16) return "evening";
  if (hour >= 10) return "day";
  return "morning";
}

const HOUR = 3_600_000, DAY = 24 * HOUR, JST = 9 * HOUR;

/**
 * Study-room bedtime in Japan time. It deliberately starts later than the night landscape above (19:00):
 * from 23:00 to 05:00 only the dogs studying right now stay at a desk and every other dog sleeps.
 */
export const STUDY_ROOM_SLEEP_START_HOUR = 23;
export const STUDY_ROOM_SLEEP_END_HOUR = 5;

function jstHour(time: number): number {
  return Math.floor((((time + JST) % DAY) + DAY) % DAY / HOUR);
}

export function isStudyRoomSleepTime(time: number): boolean {
  const hour = jstHour(time);
  return hour >= STUDY_ROOM_SLEEP_START_HOUR || hour < STUDY_ROOM_SLEEP_END_HOUR;
}

/** The first study-room bedtime boundary (23:00 or 05:00 JST) strictly after `time`. */
export function nextStudyRoomSleepBoundary(time: number): number {
  const jstMidnight = Math.floor((time + JST) / DAY) * DAY - JST;
  return [STUDY_ROOM_SLEEP_END_HOUR, STUDY_ROOM_SLEEP_START_HOUR, 24 + STUDY_ROOM_SLEEP_END_HOUR]
    .map(hour => jstMidnight + hour * HOUR).find(boundary => boundary > time)!;
}

// The web head and bundled app use the same local clock and lifecycle.
export function installHomeScene(sceneForHour: typeof homeSceneForHour) {
  function update() {
    document.documentElement.dataset.homeScene = sceneForHour(new Date().getHours());
  }

  update();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") update();
  });
  window.addEventListener("pageshow", update);
}

export const HOME_SCENE_BOOTSTRAP_SCRIPT =
  `(${installHomeScene.toString()})(${homeSceneForHour.toString()});`;
