"use client";

import Image from "next/image";
import { LoaderCircle } from "lucide-react";
import { useContext, useState, useSyncExternalStore } from "react";
import { MobileInstallContext } from "@/components/pwa/MobileInstallProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AppStorePromo } from "./AppStorePromo";

const DISMISSED_KEY = "ipa-quiz:home-install-dismissed:v1";
const subscribe = () => () => {};
const getServerSnapshot = () => true;
function getDismissedSnapshot() {
  try { return sessionStorage.getItem(DISMISSED_KEY) === "1"; } catch { return false; }
}

/** Keep the badge's 40px artwork and 10px clear space in one stable slot. */
export function HomeAppPromo({ className }: { className?: string }) {
  const state = useContext(MobileInstallContext);
  const dismissedForVisit = useSyncExternalStore(subscribe, getDismissedSnapshot, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);
  const [prompting, setPrompting] = useState(false);
  const eligible = state?.ready && !state.native && !state.standalone && state.phase !== "installed";

  async function addToHome() {
    if (!state?.available || prompting) return;
    setPrompting(true);
    try {
      // Call directly from the click; the provider owns and consumes the event.
      if (await state.install() === "dismissed") {
        setDismissed(true);
        try { sessionStorage.setItem(DISMISSED_KEY, "1"); } catch { /* retain in memory */ }
      }
    } finally { setPrompting(false); }
  }

  return (
    <div data-testid="home-app-promo" className={cn("flex h-[60px] items-start", className)}>
      {eligible && state.os === "iphone" ? <AppStorePromo className="flex" />
        : eligible && state.os === "android" && !dismissed && !dismissedForVisit
          && state.phase !== "dismissed" && (state.available || prompting) ? (
          <Button type="button" variant="ghost"
            className="group h-[60px] rounded-full p-2.5 hover:bg-transparent active:scale-100 disabled:opacity-100"
            disabled={prompting} aria-busy={prompting} onClick={() => { void addToHome(); }}>
            <span data-install-pill className="inline-flex h-10 items-center gap-2 rounded-full bg-primary py-2 pr-4 pl-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors group-hover:bg-primary-hover group-disabled:bg-primary">
              <span className="relative flex size-6 shrink-0 items-center justify-center">
                <Image src="/icon-192.png" alt="" width={24} height={24} unoptimized
                  className={cn("rounded-md", prompting && "opacity-0")} />
                {prompting ? <LoaderCircle aria-hidden="true" className="absolute size-5 motion-safe:animate-spin" /> : null}
              </span>
              ホーム画面に追加
            </span>
          </Button>
        ) : null}
    </div>
  );
}
