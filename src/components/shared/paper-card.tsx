import Link from "@/components/shared/link";
import { ArrowRight, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PaperSummary } from "@/lib/api/types";
import { kindLabel, paperContext, paperHref } from "@/lib/routes";

interface PaperCardProps {
  paper: PaperSummary;
  index?: number;
  totalInGroup?: number;
}

/** A paper as a bordered row: icon tile, title, where it belongs, badges, and an arrow that nudges on hover. */
export function PaperCard({ paper, index, totalInGroup }: PaperCardProps) {
  const showNumbering = totalInGroup !== undefined && totalInGroup > 1 && index !== undefined;

  return (
    <Link
      href={paperHref(paper)}
      className="brutal brutal-hover group flex w-full min-w-0 max-w-full items-start gap-2.5 bg-card p-2.5 transition-all sm:items-center sm:gap-4 sm:p-4"
    >
      <span className="grid size-8 shrink-0 place-items-center border-2 border-border bg-primary shadow-hard-sm transition-colors group-hover:bg-accent group-hover:text-accent-foreground sm:size-12">
        <FileText className="size-4 sm:size-6" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 space-y-1 overflow-hidden sm:space-y-1.5">
        <span className="line-clamp-2 block break-words text-sm font-bold leading-snug sm:text-base">{paper.title}</span>
        <span className="eyebrow block truncate text-[10px] text-muted-foreground sm:text-xs">{paperContext(paper)}</span>
        {(showNumbering || paper.kind !== "question_paper" || paper.language || paper.paper_code) && (
          <span className="flex min-w-0 max-w-full flex-wrap items-center gap-1.5">
            {showNumbering && (
              <span className="hidden border border-border/60 bg-muted px-1.5 py-0.2 text-[11px] font-bold uppercase sm:inline">
                Paper #{index + 1}
              </span>
            )}
            {paper.kind !== "question_paper" && <Badge tone="accent">{kindLabel(paper.kind)}</Badge>}
            {paper.language && <Badge>{paper.language}</Badge>}
            {paper.paper_code && (
              <span className="hidden sm:inline">
                <Badge>Code {paper.paper_code}</Badge>
              </span>
            )}
          </span>
        )}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-2">
        {paper.year && <Badge tone="primary">{paper.year}</Badge>}
        <ArrowRight
          className="hidden size-5 transition-transform group-hover:translate-x-1 sm:block text-muted-foreground group-hover:text-foreground"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
