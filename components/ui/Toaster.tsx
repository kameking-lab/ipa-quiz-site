"use client";

import * as React from "react";
import { AlertCircle, Check, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { TOAST_EVENT, takeFlashToast, type ToastMessage } from "@/lib/ui/toast";

const SHOW_MS = 2200;
const EXIT_MS = 180;

/**
 * One short message at a time, dropped in from the top (under the notch in
 * the iOS app). It never takes focus and ignores taps, so it can't get in the
 * way of answering. The live region stays mounted so screen readers hear it.
 */
export function Toaster() {
  const [toast, setToast] = React.useState<ToastMessage | null>(null);
  const [leaving, setLeaving] = React.useState(false);
  const timers = React.useRef<number[]>([]);

  const present = React.useCallback((next: ToastMessage) => {
    timers.current.forEach(window.clearTimeout);
    setLeaving(false);
    setToast(next);
    timers.current = [
      window.setTimeout(() => setLeaving(true), SHOW_MS),
      window.setTimeout(() => {
        setToast(null);
        setLeaving(false);
      }, SHOW_MS + EXIT_MS),
    ];
  }, []);

  React.useEffect(() => {
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<ToastMessage>).detail;
      if (detail?.message) present(detail);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    const flash = takeFlashToast();
    if (flash) present({ id: 0, ...flash });
    const pending = timers;
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      pending.current.forEach(window.clearTimeout);
    };
  }, [present]);

  const Icon = toast?.tone === "error" ? AlertCircle : toast?.tone === "info" ? Info : Check;

  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="k-toaster pointer-events-none fixed inset-x-0 z-[70] flex justify-center px-4">
      {toast && (
        <div
          key={toast.id}
          data-leaving={leaving || undefined}
          data-testid="app-toast"
          className="k-toast flex max-w-sm items-center gap-2 rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900"
        >
          <Icon
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0",
              toast.tone === "error" ? "text-red-300 dark:text-red-700" : toast.tone === "info" ? "text-sky-300 dark:text-sky-700" : "text-emerald-300 dark:text-emerald-700",
            )}
          />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
