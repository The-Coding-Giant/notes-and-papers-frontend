import { listPapers, searchPapers } from "@/lib/api/public";
import { searchSchoolNotes } from "@/content/school-notes/search";
import { fail, intParam, strParam } from "../_lib/json";

/** GET /api/search?q=&course=&year=&kind=&page=&size= -> hits, facets and suggestions. Full searches are not cached (logged); suggestion-only calls are cached. */
export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const page = intParam(p.get("page"), 1, 1, 500);
  const size = intParam(p.get("size"), 20, 1, 50);
  const suggestOnly = p.get("suggest_only") === "1" || (size === 1 && page === 1);
  const q = strParam(p.get("q")) ?? "";
  const emptyFacets = { courses: [], exams: [], years: [], kinds: [] };
  try {
    if (p.get("scope") === "notes") {
      const matches = searchSchoolNotes(q);
      return Response.json({
        notes: matches.slice((page - 1) * size, page * size),
        items: [], total: matches.length, page, size, facets: emptyFacets, suggestions: [],
      });
    }
    if (p.get("sort") === "latest" && !q && !p.get("course") && !p.get("year") && !p.get("kind")) {
      const latest = await listPapers({ sort: "latest", page, size });
      return Response.json({ ...latest, facets: emptyFacets, suggestions: [] });
    }
    const data = await searchPapers({
      q,
      course: strParam(p.get("course"), 80),
      year: strParam(p.get("year"), 4),
      kind: strParam(p.get("kind"), 20),
      page,
      size,
      suggestOnly,
    }, suggestOnly ? undefined : AbortSignal.any([req.signal, AbortSignal.timeout(15_000)]));
    return Response.json(data, {
      headers: {
        "Cache-Control": suggestOnly
          ? "public, max-age=300, stale-while-revalidate=600"
          : "no-store",
      },
    });
  } catch (e) {
    if (e instanceof DOMException && e.name === "TimeoutError") {
      return Response.json({ error: { message: "Search took too long. Try again or browse a collection." } }, { status: 504 });
    }
    return fail(e);
  }
}
