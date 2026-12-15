"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";

/**
 * Draws a PDF page by page, each page the full width of its box. The browser's own PDF viewer inside an iframe is unreliable
 * on phones (it shows a small page at the side or a blank box), so pages are drawn on canvases instead. The PDF library is
 * loaded only when this viewer opens, and the file is read from the blob given here (nothing is requested from the server).
 */
export function PdfCanvasViewer({ blob, title }: { blob: Blob; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    let cancelled = false;
    let task: PDFDocumentLoadingTask | null = null;

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        const data = new Uint8Array(await blob.arrayBuffer());
        task = pdfjs.getDocument({ data });
        const pdf = await task.promise;
        if (cancelled) return;
        host.replaceChildren();
        const width = host.clientWidth || 360;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (width / base.width) * ratio });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.style.display = "block";
          canvas.style.marginBottom = "8px";
          canvas.style.background = "#fff";
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `${title}, page ${n} of ${pdf.numPages}`);
          host.appendChild(canvas);
          await page.render({ canvas, viewport }).promise;
          if (n === 1) setState("ready");
        }
        setState("ready");
      } catch {
        if (!cancelled) setState("error");
      }
    })();

    return () => {
      cancelled = true;
      void task?.destroy();
    };
  }, [blob, title]);

  return (
    <div className="relative h-full w-full overflow-y-auto bg-muted">
      {state === "loading" && <p className="p-6 text-sm text-muted-foreground">Opening…</p>}
      {state === "error" && (
        <p className="p-6 text-sm text-destructive">This file could not be shown here.</p>
      )}
      <div ref={box} className="w-full" />
    </div>
  );
}
