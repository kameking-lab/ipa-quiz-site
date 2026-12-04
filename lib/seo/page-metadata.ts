import type { Metadata } from "next";
import { SITE_NAME } from "./config";
import { DEFAULT_OG_IMAGE } from "./og-image";

/** Next replaces nested social metadata instead of merging page fields into it.
 * Keep a canonical page's identity on social cards as well as in search. */
export function withCanonicalSocialMetadata(metadata: Metadata): Metadata {
  const canonical = metadata.alternates?.canonical;
  if (typeof canonical !== "string" || typeof metadata.title !== "string") return metadata;
  return {
    ...metadata,
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: SITE_NAME,
      images: [DEFAULT_OG_IMAGE],
      ...metadata.openGraph,
      title: metadata.title,
      description: metadata.description ?? undefined,
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      images: [DEFAULT_OG_IMAGE],
      ...metadata.twitter,
      title: metadata.title,
      description: metadata.description ?? undefined,
    },
  };
}
