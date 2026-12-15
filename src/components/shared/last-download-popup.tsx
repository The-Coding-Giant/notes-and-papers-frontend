"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/shared/link";
import { CheckCircle2, FileText, X } from "lucide-react";
import { readDownloads, type LocalDownload } from "@/lib/local-downloads";

function ago(at: number) {
  const s = Math.max(0, Math.round((Date.now() - at) / 1000));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`;
}

/**
 * A popup that shows the paper the visitor downloaded last. It reads only this device's own list (local-downloads.ts, kept in
 * the browser), so nothing is requested from the server.
 */
export function LastDownloadPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [last, setLast] = useState<LocalDownload | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      // the list is read when the popup opens, so it shows the download that was just saved
      setLast(readDownloads()[0] ?? null);
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="last-download-title"
      className="m-auto w-[min(26rem,calc(100vw-2rem))] border-2 border-border bg-card p-0 text-card-foreground shadow-hard backdrop:bg-black/50"
    >
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 id="last-download-title" className="flex items-center gap-2 text-2xl">
            <CheckCircle2 className="size-6 text-accent" aria-hidden="true" /> Downloaded
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 place-items-center border-2 border-border bg-background"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {last ? (
          <div className="flex items-start gap-3 border-2 border-border bg-background p-3">
            <span className="grid size-10 shrink-0 place-items-center border-2 border-border bg-primary">
              <FileText className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="break-words text-sm font-bold leading-snug">{last.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Last downloaded {ago(last.at)}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Check your browser downloads.</p>
        )}

        <div className="flex flex-wrap gap-2">
          {last && (
            <Link
              href={last.href}
              onClick={onClose}
              className="inline-flex min-h-11 flex-1 items-center justify-center border-2 border-border bg-primary px-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-hard-sm"
            >
              Open paper
            </Link>
          )}
          <Link
            href={"/downloads"}
            onClick={onClose}
            className="inline-flex min-h-11 flex-1 items-center justify-center border-2 border-border bg-card px-4 text-sm font-bold uppercase tracking-wider shadow-hard-sm"
          >
            My downloads
          </Link>
        </div>
      </div>
    </dialog>
  );
}
