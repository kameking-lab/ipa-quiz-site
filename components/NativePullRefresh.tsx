"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { bindNativePullRefresh } from "@/lib/ui/native-pull-refresh";

export function NativePullRefresh() {
  const pathname = usePathname();
  const indicator = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!indicator.current) return;
    return bindNativePullRefresh(indicator.current, pathname, () => window.location.reload());
  }, [pathname]);
  return <div ref={indicator} className="k-pull-refresh" data-state="idle" aria-hidden="true">
    <span className="k-pull-rotor">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.15" />
        <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </span>
  </div>;
}
