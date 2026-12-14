"use client";

import { OfflineIndicator } from "@/components/offline/OfflineIndicator";
import { type ComponentType, useEffect, useState } from "react";
import { cleanupDeadOnboardingKeys } from "@/lib/onboarding/state";
import { watchConnectivity } from "@/lib/pwa/question-cache";

const widgets = {
  shortcuts: () => import("@/components/KeyboardShortcutsHelp").then(m => m.KeyboardShortcutsHelp),
  streak: () => import("@/lib/streak/StreakTracker").then(m => m.StreakTracker),
  badges: () => import("@/components/motivation/BadgeTracker").then(m => m.BadgeTracker),
  sync: () => import("@/components/sync/CloudSyncAutoSync").then(m => m.CloudSyncAutoSync),
  pet: () => import("@/components/pet/PetCloudSync").then(m => m.PetCloudSync),
  toaster: () => import("@/components/ui/Toaster").then(m => m.Toaster),
};

// Only remember successful imports. React.lazy would also cache a rejected
// import or an empty fallback for the rest of the page's lifetime.
function IdleWidget({ load }: { load: () => Promise<ComponentType> }) {
  const [Widget, setWidget] = useState<ComponentType | null>(null);

  useEffect(() => {
    let active = true;
    let pending = false;
    let retry = false;
    async function start() {
      if (pending) {
        retry = true;
        return;
      }
      pending = true;
      try {
        const component = await load();
        if (!active) return;
        unsubscribe();
        setWidget(() => component);
      } catch {
        // Recovery can race an in-flight offline request.
        pending = false;
        if (active && retry) {
          retry = false;
          void start();
        }
      }
    }
    const unsubscribe = watchConnectivity(offline => { if (!offline) void start(); });
    void start();
    return () => {
      active = false;
      unsubscribe();
    };
  }, [load]);

  return Widget ? <Widget /> : null;
}

export function DeferredLayoutWidgets() {
  // A cold offline visit needs the saved-question link even if the browser
  // never gets an idle period to load optional widgets.
  return (
    <>
      <OfflineIndicator />
      <IdleWidgets />
    </>
  );
}

function IdleWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // One-time cleanup of the dead legacy onboarding key (phase 11 / #9).
    cleanupDeadOnboardingKeys();
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(() => setReady(true));
      return () => window.cancelIdleCallback(handle);
    }
    const timer = window.setTimeout(() => setReady(true), 200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return Object.entries(widgets).map(([key, load]) => <IdleWidget key={key} load={load} />);
}
