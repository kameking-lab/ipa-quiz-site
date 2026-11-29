"use client";

import { useSyncExternalStore } from "react";
import { isStudyRoomSleepTime, nextStudyRoomSleepBoundary } from "@/lib/home/home-scene";

const currentBedtime = () => isStudyRoomSleepTime(Date.now());
// The room is drawn after hydration (the day is unknown on the server), so the server value is never shown.
const serverBedtime = () => false;

function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  function refresh() {
    clearTimeout(timer);
    onChange();
    const now = Date.now();
    timer = setTimeout(refresh, nextStudyRoomSleepBoundary(now) - now);
  }
  refresh();
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

/** True from 23:00 to 05:00 JST, switching at the boundary even while the page stays open. */
export function useStudyRoomBedtime() {
  return useSyncExternalStore(subscribe, currentBedtime, serverBedtime);
}
