import { ArrowRight, FileText } from "lucide-react";
import Link from "@/components/shared/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { NoteSummary } from "@/lib/api/types";
import { routes } from "@/lib/routes";

export function NoteCards({ notes }: { notes: readonly NoteSummary[] }) {
  return (
    <ul className="grid min-w-0 gap-3 sm:gap-4 lg:grid-cols-2">
      {notes.map(({ slug, title, description, course_name, subject_name }) => (
        <li key={slug} className="min-w-0">
          <Card className="group h-full transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard">
            <Link href={routes.note(slug)} className="flex h-full items-start gap-3 p-4 sm:p-5">
              <span className="grid size-11 shrink-0 place-items-center border-2 border-border bg-primary text-primary-foreground shadow-hard-sm sm:size-12">
                <FileText className="size-5 sm:size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 space-y-1.5">
                <h3 className="break-words text-lg font-bold leading-snug transition-colors group-hover:text-link sm:text-xl">
                  {title}
                </h3>
                {description && (
                  <p className="line-clamp-2 text-xs text-muted-foreground sm:text-sm">
                    {description}
                  </p>
                )}
                {(course_name || subject_name) && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {course_name && <Badge tone="primary">{course_name}</Badge>}
                    {subject_name && <Badge>{subject_name}</Badge>}
                  </div>
                )}
              </div>
              <ArrowRight
                className="hidden size-5 shrink-0 text-muted-foreground sm:block"
                aria-hidden="true"
              />
            </Link>
          </Card>
        </li>
      ))}
    </ul>
  );
}
