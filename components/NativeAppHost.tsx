"use client";
import { useEffect, useState, type ComponentType } from "react";
import { nativeClient } from "@/mobile/shared/contracts";
import { usePathname, useRouter } from "next/navigation";
export function NativeAppHost() {
  const [Tools, setTools] = useState<ComponentType | null>(null);
  const pathname=usePathname();
  const router = useRouter();
  useEffect(() => {
    if (!nativeClient()) return;
    // Safe-area rules for the edge-to-edge iOS WebView (app/globals.css).
    document.documentElement.classList.add("native-app");
    void import("@/mobile/src/NativeTools").then(m=>setTools(()=>m.NativeTools)).catch(error=>console.error("[native] tools failed to load",error));
    let stopped = false;
    let stopReminders: (() => void) | undefined;
    let stopWidget: (() => void) | undefined;
    let stopExamReminders: (() => void) | undefined;
    const stopListening = () => {
      void import("@/mobile/src/study-listening").then(({ supportsStudyListening, studyListening }) => {
        if (supportsStudyListening()) return studyListening.stop();
      }).catch(() => {});
    };
    window.addEventListener("mobile:auth-transition", stopListening);
    window.addEventListener("mobile:signing-out", stopListening);
    window.addEventListener("mobile:account-deleted", stopListening);
    const report = (error: unknown) => console.error("[native] study reminders failed", error);
    void import("@/mobile/src/study-reminders").then(({ startWebStudyReminders }) => {
      if (!stopped) stopReminders = startWebStudyReminders(path => {
        if (path === "/settings#app-settings") window.location.assign(path);
        else router.push(path);
      }, report);
    }).catch(report);
    void import("@/mobile/src/exam-date-reminders").then(({ startExamDateReminders }) => {
      if (!stopped) stopExamReminders = startExamDateReminders(report);
    }).catch(report);
    const reportWidget = (error: unknown) => console.error("[native] study widget failed", error);
    void import("@/mobile/src/study-widget").then(({ startStudyWidget }) => {
      if (!stopped) stopWidget = startStudyWidget(reportWidget, path => router.push(path));
    }).catch(reportWidget);
    return () => {
      stopped = true;
      stopWidget?.();
      stopExamReminders?.();
      stopReminders?.();
      window.removeEventListener("mobile:auth-transition", stopListening);
      window.removeEventListener("mobile:signing-out", stopListening);
      window.removeEventListener("mobile:account-deleted", stopListening);
    };
  }, [router]);
  if (pathname.startsWith("/billing")) return null;
  // Until the tools chunk arrives, hold the height of their first row (only
  // visible under html.native-app, see app/globals.css) so the page below
  // does not jump when the bar appears.
  return Tools ? <Tools /> : <div className="native-tools-placeholder" aria-hidden="true" />;
}
