import { getSitemapPage } from "@/lib/api/public";

/**
 * Hub pages (exams, courses, terms, subjects: about 1,300 pages) are built once at deploy time on Vercel and then served from its
 * cache, so a visitor never waits for them to be built. Papers (about 12,000) are too many to build at deploy time; they are built
 * on the first visit and cached from then on (and `npm run prewarm` can visit them all after a deploy).
 *
 * Only on Vercel: on other hosts nothing is built in advance (Cloudflare's free plan cannot store pre-built pages).
 * The sitemap API lists exactly the published pages, so this never builds a page that does not exist.
 */
const IS_VERCEL = process.env.VERCEL === "1";
const IS_RENDER = Boolean(process.env.RENDER);

/** Path segments of every page of one sitemap type, e.g. ["exams", "gate"].
 * Prebuilds core hub routes (exams, universities, courses, terms) on Vercel and Render; subject pages (~1,000+) and
 * individual papers generate on first visit via ISR so deploys stay fast and ISR write volume stays low. */
export async function prebuiltPaths(type: "exams" | "courses" | "subjects"): Promise<string[][]> {
  if (type === "subjects") return [];
  if (!IS_VERCEL && !IS_RENDER) return [];
  try {
    const out: string[][] = [];
    let totalPages = 1;
    for (let page = 1; page <= totalPages; page++) {
      const data = await getSitemapPage(type, page);
      totalPages = data.total_pages;
      for (const item of data.items) out.push(item.path.split("/").filter(Boolean));
    }
    return out;
  } catch {
    // A hiccup at deploy time must not fail the deploy: those pages are simply built on their first visit instead.
    return [];
  }
}
