"use client";

import { ChevronRight, Download } from "lucide-react";
import { toast } from "sonner";

/**
 * The small message shown when a download starts: "Downloading…" with an arrow. It stays 5 seconds, and a tap on it opens
 * the visitor's downloads page. `detail` is an optional second line (for example how many free downloads are left).
 */
export function showDownloadToast(push: (href: string) => void, detail?: string) {
  toast.custom(
    (id) => (
      <button
        type="button"
        onClick={() => {
          toast.dismiss(id);
          push("/downloads");
        }}
        className="flex w-[min(24rem,calc(100vw-2rem))] items-center gap-3 border-2 border-border bg-card p-3 text-left text-card-foreground shadow-hard-sm"
      >
        <span className="grid size-9 shrink-0 place-items-center border-2 border-border bg-primary text-primary-foreground">
          <Download className="size-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold">Downloading…</span>
          {detail && <span className="block text-xs text-muted-foreground">{detail}</span>}
        </span>
        <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
      </button>
    ),
    { duration: 5000 },
  );
}
