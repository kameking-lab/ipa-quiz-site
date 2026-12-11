"use client";

import { useEffect, useState } from "react";
import { loadStudyFlags, supportsStudyListening } from "@/mobile/src/study-listening";

export function FreePracticeReminder() {
  const [enabled, setEnabled] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!supportsStudyListening()) return;
    const controller = new AbortController();
    const refresh = () => void loadStudyFlags(controller.signal).then(flags => {
      if (!controller.signal.aborted) setEnabled(flags.reminder);
    });
    refresh();
    const timer = window.setInterval(refresh, 30_000);
    return () => { controller.abort(); window.clearInterval(timer); };
  }, []);
  if (!enabled) return null;
  async function schedule() {
    setPending(true);
    try {
      const { scheduleFreePracticeReminder } = await import("@/mobile/src/study-reminders");
      const result = await scheduleFreePracticeReminder();
      if (result === "scheduled") setMessage("明日のお知らせを予約しました");
      if (result === "study-plan") setMessage("明日は学習計画のお知らせがあります");
      if (result === "blocked") setMessage("通知はiPhoneの設定から許可できます");
      if (result === "unavailable") setMessage("お知らせを予約できませんでした");
    } catch {
      setMessage("お知らせを予約できませんでした");
    } finally {
      setPending(false);
    }
  }
  return <div>
    {message ? <p role="status">{message}</p> :
      <button type="button" data-paywall-action="reminder" disabled={pending} onClick={() => void schedule()} className="min-h-11 text-xs font-medium text-primary underline underline-offset-4">明日の無料演習を通知する</button>}
  </div>;
}
