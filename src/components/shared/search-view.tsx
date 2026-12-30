"use client";

import Link from "@/components/shared/link";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BookOpen, FileText } from "lucide-react";
import { track } from "@/lib/track";
import { Button } from "@/components/ui/button";
import { useSearch } from "@/hooks/use-catalog";
import type { FacetBucket } from "@/lib/api/types";
import { parsePositiveInt, routes } from "@/lib/routes";
import type { SearchQuery } from "@/services/queries";
import { EmptyState } from "./empty-state";
import { ErrorBox } from "./home-sections";
import { Pagination } from "./pagination";
import { PaperList, PaperListSkeleton } from "./paper-list";
import { SearchBar } from "./search-bar";
import { SearchProgress } from "./search-progress";
import { SearchSuggestionsHub } from "./search-suggestions-hub";
import { Select } from "@/components/ui/select";

const SIZE = 20;

function toQuery(p: SearchQuery) {
  const u = new URLSearchParams();
  if (p.q) u.set("q", p.q);
  if (p.course) u.set("course", p.course);
  if (p.year) u.set("year", p.year);
  if (p.kind) u.set("kind", p.kind);
  if (p.scope) u.set("scope", p.scope);
  if (p.sort) u.set("sort", p.sort);
  if (p.page && p.page > 1) u.set("page", String(p.page));
  const s = u.toString();
  return s ? `/search?${s}` : "/search";
}

/**
 * Search is driven entirely by the JSON API: the URL holds the filters (shareable), and every change
 * issues GET /api/search?... from the browser and re-renders the results without a page reload.
 */
export function SearchView() {
  const sp = useSearchParams();
  const router = useRouter();
  const q = (sp.get("q") ?? "").trim().slice(0, 120);
  const selectedScope = sp.get("scope");
  const notes = selectedScope === "notes" ||
    (selectedScope !== "papers" && /\b(?:notes?|chapter)\b|नोट्स|अध्याय/i.test(q));
  const latest = !notes && !q && sp.get("sort") === "latest";
  const params: SearchQuery = {
    q,
    course: notes ? "" : sp.get("course") ?? "",
    year: notes ? "" : sp.get("year") ?? "",
    kind: notes ? "" : sp.get("kind") ?? "",
    scope: notes ? "notes" : selectedScope === "papers" ? "papers" : undefined,
    sort: latest ? "latest" : undefined,
    page: parsePositiveInt(sp.get("page") ?? undefined),
    size: SIZE,
  };
  const active = Boolean(q || notes || latest || params.course || params.year || params.kind);
  const { data, isPending, isFetching, isPlaceholderData, isError, error, refetch } = useSearch(params, active);

  const total = data?.total;
  useEffect(() => {
    if (params.q && total !== undefined && params.page === 1 && !isPlaceholderData)
      track("search", { query: params.q, meta: { results: total } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.q, total, isPlaceholderData]);

  const update = (patch: Partial<SearchQuery>) =>
    router.replace(toQuery({ ...params, page: 1, ...patch }), { scroll: false });

  return (
    <div className="space-y-5 sm:space-y-8">
      <div className="space-y-3 min-w-0">
        <p className="hidden eyebrow bg-accent px-2 py-0.5 text-accent-foreground sm:inline-block">
          Search archive
        </p>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl break-words leading-none">
          {latest ? "Latest papers" : notes ? "Search notes" : "Search papers"}
        </h1>
      </div>
      <SearchBar key={params.q} defaultValue={params.q} scope={notes ? "notes" : params.scope} />
      <nav aria-label="Search results type" className="grid grid-cols-2 gap-2 sm:inline-grid sm:grid-cols-[repeat(2,10rem)]">
        {(["papers", "notes"] as const).map((scope) => {
          const Icon = scope === "notes" ? BookOpen : FileText;
          return (
            <Link
              key={scope}
              href={toQuery({ q, scope, sort: scope === "papers" ? params.sort : undefined })}
              aria-current={notes === (scope === "notes") ? "page" : undefined}
              className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-border bg-card px-3 text-sm font-bold shadow-hard-sm aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground aria-[current=page]:shadow-hard"
            >
              <Icon className="size-4" aria-hidden="true" />
              {scope === "notes" ? "Notes" : "Papers"}
            </Link>
          );
        })}
      </nav>

      {!notes && !isPlaceholderData && data && (data.facets.courses.length > 0 || data.facets.years.length > 0) && (
        <details
          className="border border-border bg-card p-3 sm:border-2 sm:p-5 w-full min-w-0"
          open={Boolean(params.course || params.year || params.kind)}
        >
          <summary className="cursor-pointer py-2 text-sm font-bold">
            Filters{params.course || params.year || params.kind ? " · Active" : ""}
          </summary>
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <FilterSelect
              label="Course"
              value={params.course ?? ""}
              options={data.facets.courses}
              onChange={(course) => update({ course })}
            />
            <FilterSelect
              label="Year"
              value={params.year ?? ""}
              options={data.facets.years}
              onChange={(year) => update({ year })}
            />
            <FilterSelect
              label="Type"
              value={params.kind ?? ""}
              options={data.facets.kinds}
              onChange={(kind) => update({ kind })}
            />
            <div className="flex items-end">
              <Button variant="ghost" onClick={() => update({ course: "", year: "", kind: "" })}>
                Clear filters
              </Button>
            </div>
          </div>
        </details>
      )}

      {!active ? (
        <SearchSuggestionsHub onSelectQuery={(query) => update({ q: query })} />
      ) : isPending || isPlaceholderData ? (
        <div aria-busy="true" className="space-y-5">
          <SearchProgress key={toQuery(params)} query={params.q} />
          <PaperListSkeleton />
        </div>
      ) : isError && !data ? (
        <ErrorBox message={error.message} onRetry={() => void refetch()} />
      ) : data && data.total === 0 ? (
        <div className="space-y-10">
          <EmptyState
            title={params.q ? `No results for "${params.q}"` : "No results"}
            description="Check the spelling, remove a filter, or browse by course instead."
            action={notes ? { href: routes.notes, label: "Browse notes" } : { href: routes.universities, label: "Browse courses" }}
          />
          {data.suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.suggestions.map((suggestion) => (
                <Link key={suggestion} href={toQuery({ ...params, q: suggestion, page: 1 })} className="min-h-11 border border-border bg-card p-2 text-sm font-bold">
                  {suggestion}
                </Link>
              ))}
            </div>
          )}
          <SearchSuggestionsHub onSelectQuery={(query) => update({ q: query })} />
        </div>
      ) : data ? (
        <section
          aria-live="polite"
          aria-busy={isFetching}
          className={isFetching ? "opacity-70 transition-opacity" : ""}
        >
          {isFetching && <SearchProgress query={params.q} />}
          <p className="eyebrow mb-4 mt-4 text-muted-foreground">
            {data.total.toLocaleString("en-IN")} result{data.total === 1 ? "" : "s"} found
            {data.suggestions.length > 0 && (
              <>
                {" "}
                · Did you mean:{" "}
                {data.suggestions.slice(0, 3).map((s, i) => (
                  <span key={s}>
                    {i > 0 && ", "}
                    <Link className="underline" href={toQuery({ q: s })}>
                      {s}
                    </Link>
                  </span>
                ))}
              </>
            )}
          </p>
          <div
            onClickCapture={(e) => {
              const a = (e.target as HTMLElement).closest("a");
              const m = a?.getAttribute("href")?.match(/^\/(?:papers|exams\/[^/]+)\/([^/]+)$/);
              if (m) track("result_click", { paper_slug: m[1], query: params.q });
            }}
          >
            {notes ? (
              <div className="space-y-5">
                <nav aria-label="Notes by class" className="flex flex-wrap gap-2">
                  {[9, 10, 11, 12].map((g) => (
                    <Link
                      key={g}
                      href={routes.schoolNotes(g)}
                      className="min-h-10 border-2 border-border bg-card px-3 py-2 text-sm font-bold shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                    >
                      Class {g}
                    </Link>
                  ))}
                </nav>
                {groupNotes(data.notes ?? []).map((group) => (
                  <section key={group.key} aria-label={group.label} className="space-y-2">
                    <h2 className="flex items-center gap-2 text-base sm:text-lg">
                      <span className="border-2 border-border bg-primary px-2 py-0.5 text-xs font-black uppercase tracking-wider text-primary-foreground">
                        Class {group.grade}
                      </span>
                      <span>{group.subject}</span>
                    </h2>
                    <ul className="space-y-2">
                      {group.items.map((note) => (
                        <li key={note.slug}>
                          <Link href={routes.note(note.slug)} className="block border border-border bg-card p-3 hover:bg-muted">
                            <span className="block break-words font-bold">{note.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : <PaperList papers={data.items} />}
          </div>
          <Pagination
            page={data.page}
            size={data.size}
            total={data.total}
            hrefFor={(page) => toQuery({ ...params, page })}
          />
        </section>
      ) : null}
    </div>
  );
}

type NoteHit = { slug: string; title: string; grade: number; subject: string };

/** Notes on this page, grouped by class and then subject, in the order the search returned them. */
function groupNotes(items: NoteHit[]) {
  const groups = new Map<string, { key: string; label: string; grade: number; subject: string; items: NoteHit[] }>();
  for (const n of items) {
    const key = `${n.grade}|${n.subject}`;
    const g = groups.get(key) ?? { key, label: `Class ${n.grade} ${n.subject}`, grade: n.grade, subject: n.subject, items: [] };
    g.items.push(n);
    groups.set(key, g);
  }
  return [...groups.values()].sort((a, b) => a.grade - b.grade || a.subject.localeCompare(b.subject));
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: FacetBucket[];
  onChange: (v: string) => void;
}) {
  if (options.length === 0) return <div />;
  const id = `f-${label.toLowerCase()}`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="eyebrow">
        {label}
      </label>
      <Select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full border-2 border-input bg-card px-2 text-base font-medium"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label} ({o.count})
          </option>
        ))}
      </Select>
    </div>
  );
}
