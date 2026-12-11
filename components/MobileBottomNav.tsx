"use client";

import Link from "@/components/navigation/SiteLink";
import { usePathname } from "next/navigation";
import { Home, Search } from "lucide-react";
import { isLearningFocusRoute } from "@/lib/navigation/learning-focus";
import { cn } from "@/lib/utils";
import { SiteMenu } from "./SiteMenu";

const tabs = [
  { href: "/", label: "ホーム", icon: Home },
  { href: "/search", label: "さがす", icon: Search },
];
const tabClass = "flex min-h-(--mobile-tab-height) flex-col items-center justify-center gap-0.5 text-[11px]";

export function MobileBottomNav() {
  const pathname = usePathname();
  if (isLearningFocusRoute(pathname) || pathname?.startsWith("/auth/") || pathname === "/account/delete" || pathname === "/billing/start") return null;
  return (
    <nav aria-label="モバイル底タブ" className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card md:hidden print:hidden">
      <ul className="mx-auto flex max-w-[640px]">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname?.startsWith(href);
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
        <li className="flex-1">
          <SiteMenu key={pathname} placement="bottom_nav" className={cn(tabClass, "w-full text-muted-foreground")} />
        </li>
      </ul>
    </nav>
  );
}
