"use client";

import Link from "@/components/navigation/SiteLink";
import { usePathname } from "next/navigation";
import { Home, Menu, Search } from "lucide-react";
import { isLearningFocusRoute } from "@/lib/navigation/learning-focus";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "ホーム", icon: Home },
  { href: "/search", label: "さがす", icon: Search },
  { href: "/me", label: "メニュー", icon: Menu },
];
const tabClass = "flex min-h-(--mobile-tab-height) flex-col items-center justify-center gap-0.5 text-[11px]";

export function MobileBottomNav() {
  const pathname = usePathname();
  if (isLearningFocusRoute(pathname) || pathname?.startsWith("/auth/") || pathname === "/account/delete" || pathname === "/billing/start") return null;
  return (
    <nav aria-label="モバイル底タブ" className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card md:hidden print:hidden">
      <ul className="mx-auto flex max-w-[640px]">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname?.startsWith(href) ||
            (href === "/me" && pathname?.startsWith("/account"));
          return (
            <li key={href} className="flex-1">
              <Link href={href} prefetch={false} aria-current={active ? "page" : undefined}
                className={cn(tabClass, active ? "font-bold text-primary" : "text-muted-foreground")}>
                <Icon className="size-[22px]" aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
