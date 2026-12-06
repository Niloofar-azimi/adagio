/** Same pattern the Adagio API documents for slugs: ^[-a-zA-Z0-9_]+$ */
const SLUG_PATTERN = /^[-a-zA-Z0-9_]+$/;

/**
 * A slug can only address an article if it matches the API's slug grammar.
 * Anything else (path fragments, encoded punctuation, ...) can never exist,
 * so pages treat it as "not found" instead of calling the network.
 */
export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}
