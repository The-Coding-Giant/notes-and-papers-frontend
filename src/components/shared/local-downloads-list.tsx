"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "@/components/shared/link";
import { ArrowRight, FileText, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import {
  clearDownloads,
  forgetDownload,
  onDownloadsChange,
  readDownloads,
  type LocalDownload,
} from "@/lib/local-downloads";
import { SavedPdfViewer } from "@/components/shared/saved-pdf-viewer";
import { clearPdfs, onPdfsChange, removePdf, savedSlugs } from "@/lib/pdf-store";
import { routes } from "@/lib/routes";

// useSyncExternalStore needs a stable snapshot: re-parse only when the stored text changes.
let lastRaw: string | null | undefined;
let lastList: LocalDownload[] = [];
function snapshot(): LocalDownload[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem("np_downloads_v1");
  } catch {
    /* blocked */
  }
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastList = readDownloads();
  }
  return lastList;
}
const EMPTY: LocalDownload[] = [];

/** Downloads started in this browser, newest first. */
export function LocalDownloadsList() {
  const items = useSyncExternalStore(onDownloadsChange, snapshot, () => EMPTY);
  const router = useRouter();
  // which of the listed papers still have a saved copy on this device (read from the browser's own storage)
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [viewing, setViewing] = useState<LocalDownload | null>(null);
  useEffect(() => {
    let alive = true;
    const load = () => void savedSlugs().then((s) => alive && setSaved(s));
    load();
    const off = onPdfsChange(load);
    return () => {
      alive = false;
      off();
    };
  }, [items]);

  /** On this device: open it in a popup. Not on this device: go to the download page, which starts the download. */
  function open(d: LocalDownload, e: React.MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (saved.has(d.slug)) {
      e.preventDefault();
      setViewing(d);
    } else if (!d.slug.startsWith("note:")) {
      e.preventDefault();
      router.push(routes.download(d.slug));
    }
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="No downloads yet"
        description="Papers and notes you download in this browser will be listed here."
        action={{ href: routes.universities, label: "Browse papers" }}
      />
    );
  }

  return (
    <div className="space-y-4" data-clarity-mask="true">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {items.length} {items.length === 1 ? "download" : "downloads"}, saved in this browser
          only.
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Clear the download list in this browser?")) {
              clearDownloads();
              void clearPdfs();
            }
          }}
          className="text-xs font-bold uppercase tracking-wide text-link hover:underline"
        >
          Clear all
        </button>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((d) => (
          <li key={d.slug}>
            <Card className="group relative h-full border-2 border-border transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard">
              <Link
                href={d.href}
                onClick={(e) => open(d, e)}
                className="flex h-full flex-col justify-between gap-4 p-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center border-2 border-border bg-primary shadow-hard-sm sm:size-12">
                    <FileText className="size-5 sm:size-6" aria-hidden="true" />
                  </span>
                  <h2 className="min-w-0 flex-1 pr-6 text-base font-bold leading-snug group-hover:text-link sm:text-lg">
                    {d.title}
                  </h2>
                </div>
                <div className="flex items-center justify-between border-t border-border/30 pt-3 text-xs font-semibold text-muted-foreground">
                  <span>
                    {new Date(d.at).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 text-foreground group-hover:underline">
                    {saved.has(d.slug)
                      ? "Preview"
                      : d.slug.startsWith("note:")
                        ? "Open"
                        : "Download"}{" "}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
              <button
                type="button"
                aria-label={`Remove ${d.title} from the list`}
                onClick={() => {
                  forgetDownload(d.slug);
                  void removePdf(d.slug);
                }}
                className="absolute right-2 top-2 grid size-7 place-items-center text-muted-foreground hover:bg-muted hover:text-destructive"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </Card>
          </li>
        ))}
      </ul>
      <SavedPdfViewer
        slug={viewing?.slug ?? null}
        title={viewing?.title ?? ""}
        onClose={() => setViewing(null)}
      />
    </div>
  );
}
