import { Search } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { JsonLdScript } from "@/components/shared/json-ld";
import { NoteCards } from "@/components/shared/note-cards";
import { RbseCardGrid } from "@/components/shared/rbse-simple";
import { Pagination } from "@/components/shared/pagination";
import { getSchoolNote, schoolChapterDescription, schoolClasses } from "@/content/school-notes";
import { listNotes } from "@/lib/api/public";
import type { Paginated, NoteSummary } from "@/lib/api/types";
import { parsePositiveInt, routes } from "@/lib/routes";
import { buildMetadata, collectionPageLd, itemListLd } from "@/lib/seo";

export const revalidate = 604800;
const SIZE = 20;
const DESCRIPTION =
  "Read school notes for Classes 9, 10, 11 and 12 by subject and chapter, or search the library for study notes and PDFs.";

export async function generateMetadata(props: PageProps<"/notes">) {
  const query = await props.searchParams;
  return buildMetadata({
    title: "Study Notes for Classes 9, 10, 11 and 12",
    description: DESCRIPTION,
    path: routes.notes,
    noindex: Object.keys(query).length > 0,
  });
}

async function load(page: number, q: string): Promise<Paginated<NoteSummary>> {
  try {
    return await listNotes({ page, size: SIZE, q: q || undefined });
  } catch {
    return { items: [], total: 0, page, size: SIZE };
  }
}

export default async function NotesPage(props: PageProps<"/notes">) {
  const sp = await props.searchParams;
  const q = [sp.q].flat()[0]?.toString().slice(0, 120) ?? "";
  const page = parsePositiveInt([sp.page].flat()[0]?.toString());
  const data = await load(page, q);

  return (
    <div className="space-y-8 sm:space-y-12">
      <header className="space-y-3">
        <h1 className="break-words font-display text-3xl uppercase leading-tight tracking-tight sm:text-5xl">
          Notes for Class 9, 10, 11 &amp; 12
        </h1>
        <p className="max-w-3xl text-muted-foreground">
          {schoolClasses.reduce((n, c) => n + c.chapters.length, 0)} chapter notes with PDFs, by class and subject. Pick your
          class.
        </p>
        <form
          action={routes.notes}
          role="search"
          className="flex max-w-xl flex-col gap-2 sm:flex-row"
        >
          <label htmlFor="notes-q" className="sr-only">
            Search notes
          </label>
          <input
            id="notes-q"
            name="q"
            defaultValue={q}
            maxLength={120}
            placeholder="Search notes by title or subject"
            className="h-11 w-full border-2 border-input bg-card px-3.5 text-base font-medium placeholder:font-normal placeholder:text-muted-foreground focus-visible:outline-none focus-visible:shadow-hard-sm"
          />
          <button
            className="inline-flex h-11 items-center justify-center gap-2 border-2 border-border bg-primary px-5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-hard-sm transition-all hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5"
            type="submit"
          >
            <Search className="size-4" aria-hidden="true" /> Search
          </button>
        </form>
      </header>

      {!q && page === 1 && (
        <section aria-labelledby="school-notes-heading" className="space-y-4">
          <JsonLdScript
            data={[
              collectionPageLd("School notes", routes.notes, DESCRIPTION),
              itemListLd(
                schoolClasses.map(({ grade, title }) => ({
                  name: title,
                  path: routes.schoolNotes(grade),
                })),
              ),
            ]}
          />
          <h2 id="school-notes-heading" className="font-display text-xl uppercase tracking-wide sm:text-2xl">
            School notes by class
          </h2>
          <RbseCardGrid
            noun="chapter note"
            cta="Read notes"
            items={schoolClasses.map(({ grade, title, chapters, subjects }) => ({
              href: routes.schoolNotes(grade),
              name: title,
              count: chapters.length,
              badge: `${subjects.length} subjects`,
              tag: "School notes",
            }))}
          />
        </section>
      )}

      {data.items.length === 0 ? (
        <EmptyState
          title={q ? `No notes for "${q}"` : "No recent notes"}
          description="Student notes appear here after review."
          action={{ href: "/upload", label: "Upload notes" }}
        />
      ) : (
        <section aria-labelledby="notes-results" className="space-y-4">
          <h2 id="notes-results" className="font-display text-xl uppercase tracking-wide sm:text-2xl">
            {q ? "Search results" : "Recent notes"}
          </h2>
          <NoteCards notes={data.items.map((note) => {
            const lesson = getSchoolNote(note.slug);
            return lesson ? { ...note, description: schoolChapterDescription(lesson) } : note;
          })} />
          <Pagination
            page={data.page}
            size={data.size}
            total={data.total}
            hrefFor={(p) =>
              `${routes.notes}?${new URLSearchParams({ ...(q ? { q } : {}), page: String(p) })}`
            }
          />
        </section>
      )}
    </div>
  );
}
