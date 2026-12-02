import { searchPapers } from "@/lib/api/public";
import { fail, intParam, strParam } from "../_lib/json";

/** GET /api/search?q=&course=&year=&kind=&page=&size= -> hits, facets and suggestions. Full searches are not cached (logged); suggestion-only calls are cached. */
export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const page = intParam(p.get("page"), 1, 1, 500);
  const size = intParam(p.get("size"), 20, 1, 50);
  const suggestOnly = p.get("suggest_only") === "1" || (size === 1 && page === 1);
  try {
    const data = await searchPapers({
      q: strParam(p.get("q")) ?? "",
      course: strParam(p.get("course"), 80),
      year: strParam(p.get("year"), 4),
      kind: strParam(p.get("kind"), 20),
      page,
      size,
      suggestOnly,
    });
    return Response.json(data, {
      headers: {
        "Cache-Control": suggestOnly
          ? "public, max-age=300, stale-while-revalidate=600"
          : "no-store",
      },
    });
  } catch (e) {
    return fail(e);
  }
}
