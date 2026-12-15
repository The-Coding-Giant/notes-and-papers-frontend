"use client";

import Link from "@/components/shared/link";
import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { routes } from "@/lib/routes";

export function SearchProgress({ query }: { query?: string }) {
  const [takingLonger, setTakingLonger] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setTakingLonger(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-2 border-2 border-border bg-card p-4">
      <p role="status" className="flex items-start gap-2 text-sm font-semibold">
        <LoaderCircle className="mt-0.5 size-4 shrink-0 motion-safe:animate-spin" aria-hidden="true" />
        <span className="min-w-0 [overflow-wrap:anywhere]">
          {takingLonger ? "Search is taking longer than usual." : query ? `Searching for “${query}”…` : "Loading results…"}
        </span>
      </p>
      {takingLonger && (
        <p className="text-sm text-muted-foreground">
          You can also <Link href={routes.notes} className="underline">browse notes</Link> or{" "}
          <Link href="/explore" className="underline">browse paper collections</Link>.
        </p>
      )}
    </div>
  );
}
