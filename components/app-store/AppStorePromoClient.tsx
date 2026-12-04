"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { APP_STORE } from "@/lib/app-store";
import { nativeClient } from "@/mobile/shared/contracts";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
// 判定前は非表示にして、アプリ内での初期表示も防ぐ。
const getServerSnapshot = () => false;
// iPhone アプリしか無いので、Android では App Store の案内を出さない（トップでは「ホーム画面に追加」を出す）。
const getBrowserSnapshot = () => !nativeClient() && !/android/i.test(navigator.userAgent);

function isAppleMobile(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

export function AppStorePromoClient({ className, hideOnHome = false }: { className?: string; hideOnHome?: boolean }) {
  const browser = useSyncExternalStore(subscribe, getBrowserSnapshot, getServerSnapshot);
  const pathname = usePathname();
  // トップで本文側（HomeAppPromo）にバッジが出るのは iPhone/iPad だけなので、その時だけフッターでは重ねて出さない。
  // PC のトップではフッターのバッジを残す。
  if (!browser || pathname === "/billing/start" || (hideOnHome && pathname === "/" && isAppleMobile())) return null;

  return (
    <div className={cn("native-app-hidden", className)}>
      <a
        href={APP_STORE.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex p-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src="/brand/download-on-the-app-store-ja.svg"
          alt="過去問AIをApp Storeでダウンロード"
          width={109}
          height={40}
          className="h-10 w-auto"
          unoptimized
        />
      </a>
    </div>
  );
}
