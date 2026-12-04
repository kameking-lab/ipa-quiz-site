"use client";

import Link from "@/components/navigation/SiteLink";
import { useState, type ComponentProps } from "react";

/** Keep the native anchor and Next navigation. Warm the route on interaction. */
export default function IntentLink({ href, prefetch, onMouseEnter, onTouchStart, onFocus, ...props }: ComponentProps<typeof Link>) {
  const [target, setTarget] = useState<typeof href | null>(null);
  const activate = () => setTarget(href);
  return <Link {...props} href={href} prefetch={target === href ? prefetch : false}
    onMouseEnter={event => { onMouseEnter?.(event); activate(); }}
    onTouchStart={event => { onTouchStart?.(event); activate(); }}
    onFocus={event => { onFocus?.(event); activate(); }}
  />;
}
