"use client";

import { useSyncExternalStore } from "react";
import { jstDateString } from "@/lib/streak/core";

const currentJapanDate = () => jstDateString();
// Shared HTML and RSC payloads contain no countdown or date-dependent status.
const serverJapanDate = () => null;

function subscribeToJapanDate(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  window.addEventListener("focus", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

export function useJapanDate() {
  return useSyncExternalStore(subscribeToJapanDate, currentJapanDate, serverJapanDate);
}
