"use client";

import { useEffect } from "react";
import type { OfflineQuestionLink } from "@/lib/pwa/offline-questions";
import { saveOfflineQuestions } from "@/lib/storage/offline-questions";
import { readSettings } from "@/lib/storage/settings";

export function RememberOfflineQuestion({ link }: { link: OfflineQuestionLink }) {
  useEffect(() => {
    if (readSettings().recordHistory) saveOfflineQuestions([link], Date.now());
  }, [link]);
  return null;
}
