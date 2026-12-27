"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { LastDownloadPopup } from "@/components/shared/last-download-popup";
import { noteDownloadUrl } from "@/lib/api/urls";
import { rememberDownload } from "@/lib/local-downloads";
import { routes } from "@/lib/routes";

export function NoteDownloadLink({ slug, title, href }: { slug: string; title: string; href?: string }) {
  const [popupOpen, setPopupOpen] = useState(false);
  function remember() {
    rememberDownload({ slug: `note:${slug}`, title, href: routes.note(slug) });
    setPopupOpen(true);
  }

  return (
    <>
      <a
        href={href ?? noteDownloadUrl(slug)}
        download={href ? `${slug}.pdf` : undefined}
        onClick={remember}
        className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-border bg-primary px-6 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-hard-sm hover:shadow-hard"
      >
        <Download className="size-5 shrink-0" aria-hidden="true" /> Download PDF
      </a>
      <LastDownloadPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}
