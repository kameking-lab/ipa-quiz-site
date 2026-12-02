import { SITE_BASE_URL } from "./config";
import { PAYWALLED_SELECTOR } from "../billing/paywall";

export function searchBreadcrumbs(items: readonly { name: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList" as const,
    itemListElement: items.map(({ name, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: href.startsWith("/") ? SITE_BASE_URL + href : href,
    })),
  };
}

/** IPA practice questions are editorial exams, not flashcards or community answers. */
export function questionSearchGraph(items: readonly { name: string; href: string }[], canonical: string, paywalled: boolean) {
  const breadcrumbs = searchBreadcrumbs(items);
  return {
    "@context": "https://schema.org",
    "@graph": paywalled ? [breadcrumbs, {
      "@type": "WebPage",
      url: canonical,
      isAccessibleForFree: false,
      hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: PAYWALLED_SELECTOR },
    }] : [breadcrumbs],
  };
}
