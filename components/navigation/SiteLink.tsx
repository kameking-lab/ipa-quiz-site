import Link from "next/link";
import type { ComponentProps } from "react";
import { vignetteAttribute } from "@/lib/ads/vignette-destination";

export default function SiteLink({ href, ...props }: ComponentProps<typeof Link>) {
  let destination: string | undefined;
  if (typeof href === "string") {
    destination = href;
  } else {
    const host = href.host || (href.hostname && [href.hostname, href.port].filter(Boolean).join(":"));
    const path = href.pathname ?? "";
    destination = host ? `${href.protocol ?? ""}//${host}${path}` : `${href.protocol ?? ""}${path}`;
  }
  return <Link {...props} href={href} data-google-vignette={vignetteAttribute(destination)} />;
}

/** Preserve normal document navigation for links that already use an anchor. */
export function SiteAnchor({ href, ...props }: ComponentProps<"a">) {
  return <a {...props} href={href} data-google-vignette={vignetteAttribute(href)} />;
}
