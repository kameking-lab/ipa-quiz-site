// Only object URLs for verified native images may pass the Markdown URL filter.
// The native store removes them when releasing the file or changing accounts.
export const verifiedImageUrls = new Set<string>();
