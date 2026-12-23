/*
  22/12/2026 (indexacao-2212): the town x service pages were the same template
  with the town name swapped (43-62% alike, word 3-grams). Each one now 301s to
  its town page (/service-areas/<town>), except the pages below, which already
  had impressions in Search Console and will be rewritten with their own facts.
  Kept in sync with the redirects in next.config.mjs (same list).
*/
export const keptCityServices: ReadonlySet<string> = new Set([
  'acton/home-additions',
  'berlin/sunrooms',
  'brookline/sunrooms',
  'dedham/sunrooms',
  'leicester/kitchen-remodeling',
  'millis/siding-installation',
  'milton/siding-installation',
  'newton/home-additions',
  'norfolk/home-additions',
  'princeton/sunrooms',
  'stoneham/basement-finishing',
  'walpole/sunrooms',
  'watertown/custom-deck-construction',
  'wellesley/sunrooms',
  'westborough/home-additions',
  'westborough/screen-porches',
]);

export function isKeptCityService(citySlug: string, serviceSlug: string): boolean {
  return keptCityServices.has(`${citySlug}/${serviceSlug}`);
}
