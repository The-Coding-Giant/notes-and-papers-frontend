import { Download } from "lucide-react";

/** Phones only: a small button that stays in view and jumps to the download panel at the end of the article. */
export function MobileDownloadPill() {
  return (
    <a
      href="#download"
      className="fixed bottom-[4.9rem] left-3.5 z-30 inline-flex h-11 items-center gap-2 border-2 border-border bg-primary px-4 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 sm:hidden"
    >
      <Download className="size-4" aria-hidden="true" />
      Download PDF
    </a>
  );
}
