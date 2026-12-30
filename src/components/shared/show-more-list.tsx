"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A list that shows its first few items and a "View more" button for the rest. The hidden items stay in the page
 * (only hidden from view), so nothing is lost for search engines or without JavaScript.
 */
export function ShowMoreList({
  items,
  initial = 3,
  className,
  label = "View more",
}: {
  items: ReactNode[];
  initial?: number;
  className?: string;
  label?: string;
}) {
  const [all, setAll] = useState(false);
  const extra = items.length - initial;
  return (
    <>
      <ul className={className}>
        {items.map((item, i) => (
          <li key={i} hidden={!all && i >= initial} className={cn(i >= initial && "[&[hidden]]:hidden")}>
            {item}
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 border-2 border-border bg-card px-4 text-sm font-bold uppercase tracking-wider shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          {all ? "Show less" : `${label} (${extra})`}
          {all ? <ChevronUp className="size-4" aria-hidden="true" /> : <ChevronDown className="size-4" aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
