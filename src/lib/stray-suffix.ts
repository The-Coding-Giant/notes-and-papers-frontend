/**
 * Google still knows many addresses made of a real page address plus a stray "-4" or "-5" (an old build mixed a number into
 * the page keys). They answer 404 although the page without the number exists. A page that finds nothing asks this for the
 * address without that number and redirects there when it exists, so those old addresses collapse into the real page.
 */
export function withoutStraySuffix(slug: string): string | null {
  const m = /^(.+)-(\d{1,2})$/.exec(slug);
  return m ? m[1] : null;
}
