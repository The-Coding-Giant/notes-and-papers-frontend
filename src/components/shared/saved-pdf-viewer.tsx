"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { PdfCanvasViewer } from "@/components/shared/pdf-canvas-viewer";
import { getPdf } from "@/lib/pdf-store";

/** A popup that shows a PDF saved on this device. The file comes from the browser's own storage: no request is made. */
export function SavedPdfViewer({
  slug,
  title,
  onClose,
}: {
  slug: string | null;
  title: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [file, setFile] = useState<Blob | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!slug) {
      if (d.open) d.close();
      return;
    }
    let made: string | null = null;
    let cancelled = false;
    void getPdf(slug).then((blob) => {
      if (cancelled) return;
      if (!blob) {
        setMissing(true);
        return;
      }
      made = URL.createObjectURL(blob);
      setFile(blob);
      setUrl(made);
    });
    if (!d.open) d.showModal();
    return () => {
      cancelled = true;
      if (made) URL.revokeObjectURL(made);
      setUrl(null);
      setFile(null);
      setMissing(false);
    };
  }, [slug]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={title}
      className="m-auto h-[min(90dvh,56rem)] w-[min(60rem,calc(100vw-1rem))] border-2 border-border bg-card p-0 text-card-foreground shadow-hard backdrop:bg-black/60"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 border-b-2 border-border bg-muted/60 p-2.5 sm:px-4">
          <p className="min-w-0 flex-1 truncate text-sm font-bold">{title}</p>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener"
              className="inline-flex h-9 items-center gap-1.5 border-2 border-border bg-card px-2.5 text-xs font-bold uppercase tracking-wider"
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />{" "}
              <span className="hidden sm:inline">New tab</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 place-items-center border-2 border-border bg-background"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        {file ? (
          <div className="min-h-0 flex-1">
            <PdfCanvasViewer blob={file} title={title} />
          </div>
        ) : (
          <p className="p-6 text-sm text-muted-foreground">
            {missing ? "This file is no longer saved on this device." : "Opening…"}
          </p>
        )}
      </div>
    </dialog>
  );
}
