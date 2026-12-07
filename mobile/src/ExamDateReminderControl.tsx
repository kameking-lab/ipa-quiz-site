import { useEffect, useState } from "react";
import Link from "@/components/navigation/IntentLink";
import { changeExamDateReminders, EXAM_DATE_SETTINGS_CHANGED, readExamDateReminders, supportsExamDateReminders } from "./exam-date-reminders";
import { NOTIFICATION_SETTINGS_MESSAGE } from "./study-reminders";

export function ExamDateReminderControl({ offline = false }: { offline?: boolean }) {
  const [setting, setSetting] = useState<Awaited<ReturnType<typeof readExamDateReminders>>>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!supportsExamDateReminders()) return;
    let active = true;
    const update = () => void readExamDateReminders().then(value => { if (active) setSetting(value); })
      .catch(() => { if (active) setMessage("日程通知の設定を読み込めませんでした。"); });
    update();
    window.addEventListener(EXAM_DATE_SETTINGS_CHANGED, update);
    return () => {
      active = false;
      window.removeEventListener(EXAM_DATE_SETTINGS_CHANGED, update);
    };
  }, []);

  async function change(enabled: boolean) {
    setBusy(true);
    setMessage("");
    try {
      await changeExamDateReminders(enabled);
      setSetting(await readExamDateReminders());
    } catch {
      setMessage("日程通知の設定を更新できませんでした。");
    } finally {
      setBusy(false);
    }
  }

  if (!setting || (offline && !setting.target)) return message ? <p role="status">{message}</p> : null;
  return <section className="space-y-2 rounded-xl border border-border p-3">
    <h2 className="font-bold">試験日・申込締切の通知</h2>
    {setting.target ? <>
      <label className="flex min-h-11 items-center gap-2">
        <input type="checkbox" role="switch" className="size-5 accent-primary" checked={setting.enabled} disabled={busy}
          onChange={event => void change(event.currentTarget.checked)} />
        {setting.target.name}の日程を通知する
      </label>
    </> : null}
    {!offline && <Link href="/search" className="inline-flex min-h-11 items-center underline">
      {setting.target ? "通知する資格を選び直す" : "通知する資格を選ぶ"}
    </Link>}
    {(message || setting.blocked) && <p role="status">{message || NOTIFICATION_SETTINGS_MESSAGE}</p>}
  </section>;
}
