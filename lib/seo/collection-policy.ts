/**
 * A category containing one question repeats the individual question's discovery
 * path without offering a comparison or collection. Public discovery links and
 * sitemaps use the same threshold as the category page’s robots metadata.
 * This is our editorial choice, not a Google minimum question/word count.
 */
export function isIndexableCategoryCollection(questionCount: number): boolean {
  return questionCount > 1;
}
