"use client";

import Link from "@/components/navigation/IntentLink";
import { trackEvent } from "@/lib/analytics/events";
import { PRICE_PAGE_LINK } from "@/lib/billing/price-page-link";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const menuLink = "inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary";

export function SiteMenu({ placement, className }: { placement: "header" | "bottom_nav"; className: string }) {
  return (
    <Sheet onOpenChange={open => {
      if (open) trackEvent({ name: "site_menu_open", placement });
    }}>
      <SheetTrigger className={className}>
        <Menu aria-hidden="true" className={placement === "header" ? "size-4" : "size-[22px]"} />
        メニュー
      </SheetTrigger>
      <SheetContent side={placement === "header" ? "right" : "bottom"} aria-describedby={undefined}>
        <SheetTitle>メニュー</SheetTitle>
        <nav aria-label="サイトメニュー" className="mt-4 grid pb-[env(safe-area-inset-bottom)]">
          <SheetClose asChild>
            <Link href="/search" className={menuLink}
              onClick={() => trackEvent({ name: "site_menu_link_click", placement, destination: "search" })}>さがす</Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/me" className={menuLink}
              onClick={() => trackEvent({ name: "site_menu_link_click", placement, destination: "study_record" })}>学習記録</Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href={PRICE_PAGE_LINK.href} prefetch={false} className={menuLink}
              onClick={() => trackEvent({ name: "billing_link_click", placement: placement === "header" ? "header_menu" : "bottom_menu" })}>
              {PRICE_PAGE_LINK.label}
            </Link>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
