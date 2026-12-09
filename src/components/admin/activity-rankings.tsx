import Link from "@/components/shared/link";
import type { AdminTopSearch } from "@/lib/api/types";
import { routes } from "@/lib/routes";

export function ActivityRankings({ searches, days }: { searches: AdminTopSearch[]; days: number }) {
  return (
    <section className="min-w-0 border-2 border-border bg-card p-4 shadow-hard-sm">
      <h2 className="text-xl font-black uppercase">Most searched terms</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        {days === 1 ? "Last 24 hours" : `Last ${days} days`} · Matching case and spacing grouped
        together
      </p>
      {searches.length === 0 ? (
        <p className="py-6 text-sm text-muted-foreground">
          No search terms recorded for this period.
        </p>
      ) : (
        <ol className="mt-3 divide-y divide-border">
          {searches.map((search, index) => (
            <li key={search.query} className="flex items-start gap-3 py-3 text-sm">
              <span className="w-5 shrink-0 font-mono text-xs text-muted-foreground">
                {index + 1}.
              </span>
              <div className="min-w-0 flex-1">
                <Link
                  href={routes.search(search.query)}
                  className="break-words font-semibold text-link hover:underline"
                >
                  {search.query}
                </Link>
                {search.no_results > 0 && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {search.no_results.toLocaleString("en-IN")} returned no results
                  </p>
                )}
              </div>
              <span className="shrink-0 text-right tabular-nums">
                <strong className="block">{search.count.toLocaleString("en-IN")}</strong>
                <span className="text-xs text-muted-foreground">searches</span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
