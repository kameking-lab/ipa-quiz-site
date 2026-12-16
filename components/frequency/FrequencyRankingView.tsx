"use client";

import { useEffect, useRef } from "react";
import { trackFrequencyEvent } from "@/lib/analytics/frequency";

export function FrequencyRankingView({ exam }: { exam: string }) {
  const viewed = useRef<string | null>(null);
  useEffect(() => {
    if (viewed.current === exam) return;
    viewed.current = exam;
    trackFrequencyEvent("frequency_ranking_viewed", exam);
  }, [exam]);
  return null;
}
