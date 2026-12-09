import subjectSnapshot from "@/content/single-paper-subjects.json";
import { guides } from "@/content/guides";
import { schoolChapters } from "@/content/school-notes";
import { getExam, getSitemapPage } from "@/lib/api/public";
import { SITE_URL } from "@/lib/env";
import { getRbseClassSubjects, RBSE_CHANNELS } from "@/lib/rbse-channels";
import { routes } from "@/lib/routes";
import { STATIC_PATHS, isSitemapType, urlsetXml, xmlResponse } from "@/lib/sitemap";

export const revalidate = 86400;

export async function GET(_req: Request, ctx: RouteContext<"/sitemaps/[type]/[file]">) {
  const baseUrl = SITE_URL;
  const { type, file } = await ctx.params;
  const match = /^(\d+)\.xml$/.exec(file);
  if (!match || !isSitemapType(type)) return new Response("Not found", { status: 404 });
  const page = Number(match[1]);
  if (!Number.isSafeInteger(page) || page < 1 || (type === "static" && page !== 1)) {
    return new Response("Not found", { status: 404 });
  }

  if (type === "static") {
    const lastmod = new Date().toISOString().split("T")[0];
    const exam = await getExam("uni-rajasthanboard").catch(() => null);
    const boardSubjects = exam
      ? Object.keys(RBSE_CHANNELS).flatMap((channel) =>
          getRbseClassSubjects(exam, channel)
            .filter(({ paperCount }) => paperCount > 1)
            .map(({ href, lastModified }) => ({ path: href, lastmod: lastModified || lastmod })),
        )
      : [];
    return xmlResponse(
      urlsetXml(
        [
          ...STATIC_PATHS.map((path) => ({ path, lastmod })),
          ...boardSubjects,
          {
            path: routes.guides,
            lastmod:
              guides
                .map((guide) => guide.dateModified)
                .sort()
                .at(-1) ?? lastmod,
          },
          ...guides.map((guide) => ({
            path: routes.guide(guide.slug),
            lastmod: guide.dateModified,
          })),
        ],
        baseUrl,
      ),
    );
  }

  if (type === "notes" && page === 1 && schoolChapters.length > 0) {
    const data = await getSitemapPage(type, page).catch(() => null);
    const entries = new Map((data?.items ?? []).map((item) => [item.path, item]));
    for (const { slug, dateModified } of schoolChapters) {
      const path = routes.note(slug);
      entries.set(path, { path, lastmod: dateModified });
    }
    return xmlResponse(urlsetXml([...entries.values()], baseUrl));
  }

  try {
    const data = await getSitemapPage(type, page);
    // Never return an empty <urlset></urlset> because Google Search Console flags it as "1 error: Empty sitemap"
    // Use the count snapshot only for the same catalog revision. A changed entry
    // is eligible again so a second published paper can restore sitemap coverage.
    const singlePaper = subjectSnapshot as Record<string, string | undefined>;
    const items = type === "subjects"
      ? data.items.filter(({ path, lastmod }) => singlePaper[path] !== lastmod)
      : data.items;
    if (items.length === 0) return new Response("Not found", { status: 404 });
    return xmlResponse(urlsetXml(items, baseUrl));
  } catch {
    return new Response("Sitemap temporarily unavailable", { status: 503 });
  }
}
