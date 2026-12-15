/**
 * Browser-side data fetchers for public data. Each one is a plain request to this site's JSON API
 * (`/api/*`, see src/app/api) and returns the parsed response, so the request/response cycle is visible in
 * the browser's Network tab and easy to follow.
 */
import type { ListParams } from "@/lib/api/public";
import type {
  ExamSummary,
  Paginated,
  PaperSummary,
  SearchResponse,
  UniversityListItem,
} from "@/lib/api/types";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

function qs(params: Record<string, string | number | undefined | null>) {
  const u = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") u.set(k, String(v));
  }
  const s = u.toString();
  return s ? `?${s}` : "";
}

const inFlightRequests = new Map<string, Promise<unknown>>();

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  if (signal?.aborted) {
    throw new DOMException("The user aborted a request.", "AbortError");
  }

  const request = async () => {
    const res = await fetch(url, { headers: { Accept: "application/json" }, signal });
    if (!res.ok) {
      let message = "Something went wrong. Please try again.";
      try {
        message = ((await res.json()) as { error?: { message?: string } }).error?.message ?? message;
      } catch {
        /* non-JSON body */
      }
      throw new HttpError(res.status, message);
    }
    return (await res.json()) as T;
  };

  // A cancelled query and its replacement must have independent requests.
  if (signal) return request();
  const existing = inFlightRequests.get(url);
  if (existing) return existing as Promise<T>;

  const promise = request().finally(() => inFlightRequests.delete(url));
  inFlightRequests.set(url, promise);
  return promise;
}

/** GET /api/universities */
export const fetchUniversities = (signal?: AbortSignal) =>
  getJson<UniversityListItem[]>("/api/universities", signal);

/** GET /api/exams */
export const fetchExams = (kind?: ExamSummary["kind"], signal?: AbortSignal) =>
  getJson<ExamSummary[]>(`/api/exams${qs({ kind })}`, signal);

/** GET /api/papers */
export const fetchPapers = (params: ListParams, signal?: AbortSignal) =>
  getJson<Paginated<PaperSummary>>(`/api/papers${qs({ ...params })}`, signal);

export interface SearchQuery {
  q?: string;
  course?: string;
  year?: string;
  kind?: string;
  page?: number;
  size?: number;
  suggest_only?: number;
  scope?: "notes" | "papers";
  sort?: "latest";
}

/** GET /api/search */
export async function fetchSearch(params: SearchQuery, signal?: AbortSignal) {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (signal?.aborted) cancel();
  signal?.addEventListener("abort", cancel, { once: true });
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    cancel();
  }, params.suggest_only ? 5000 : 20_000);
  try {
    return await getJson<SearchResponse>(`/api/search${qs({ ...params })}`, controller.signal);
  } catch (error) {
    if (timedOut && !signal?.aborted) {
      throw new Error("Search is taking longer than expected. Try again or browse by course.");
    }
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", cancel);
  }
}
