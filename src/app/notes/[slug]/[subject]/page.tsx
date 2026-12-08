import { notFound } from "next/navigation";
import { ArrowRight, FileText } from "lucide-react";
import Link from "@/components/shared/link";
import { JsonLdScript } from "@/components/shared/json-ld";
import { NotesDirectory } from "@/components/shared/notes-directory";
import { Card } from "@/components/ui/card";
import { getSchoolClass, schoolClasses, schoolClassCrumbs } from "@/content/school-notes";
import { notesSubjectIntro } from "@/lib/catalog-intros";
import { routes } from "@/lib/routes";
import { buildMetadata, collectionPageLd, itemListLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return schoolClasses.flatMap(({ slug, subjects }) =>
    subjects.map((subject) => ({ slug, subject: subject.slug })),
  );
}

type Props = { params: Promise<{ slug: string; subject: string }> };

function subjectPage({ slug, subject: subjectSlug }: Awaited<Props["params"]>) {
  const schoolClass = getSchoolClass(slug);
  const subject = schoolClass?.subjects.find(({ slug }) => slug === subjectSlug);
  if (!schoolClass || !subject) notFound();

  const chapters = schoolClass.chapters.filter(({ subject }) => subject === subjectSlug);
  const title = `Class ${schoolClass.grade} ${subject.name} Notes`;
  const sample = chapters
    .slice(0, 2)
    .map(({ title }) => title)
    .join(" and ");
  return {
    grade: schoolClass.grade,
    chapters,
    title,
    description: `Browse ${chapters.length} Class ${schoolClass.grade} ${subject.name} chapter notes and PDFs, including ${sample}.`,
    path: routes.schoolSubject(schoolClass.grade, subjectSlug),
  };
}

export async function generateMetadata({ params }: Props) {
  return buildMetadata(subjectPage(await params));
}

export default async function SubjectNotesPage({ params }: Props) {
  const { grade, chapters, title, description, path } = subjectPage(await params);
  const books = [...new Set(chapters.map(({ book }) => book))];

  return (
    <NotesDirectory
      title={title}
      path={path}
      parents={schoolClassCrumbs(grade)}
      intro={notesSubjectIntro(title, chapters)}
    >
      <JsonLdScript
        data={[
          collectionPageLd(title, path, description),
          itemListLd(chapters.map(({ slug, title }) => ({ name: title, path: routes.note(slug) }))),
        ]}
      />
      {books.map((book) => (
        <section key={book} className="space-y-3">
          <h2 className="font-display text-xl uppercase tracking-wide sm:text-2xl">{book || "Chapter notes"}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {chapters
              .filter((chapter) => chapter.book === book)
              .map((chapter) => (
                <li key={chapter.slug}>
                  <Card className="group h-full border-2 border-border transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard">
                    <Link
                      href={routes.note(chapter.slug)}
                      lang={chapter.language}
                      className="flex min-h-16 items-center gap-3.5 p-3 sm:p-4"
                    >
                      <span className="grid size-10 shrink-0 place-items-center border-2 border-border bg-primary text-foreground shadow-hard-sm transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <FileText className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block break-words text-base font-bold leading-snug group-hover:text-link sm:text-lg">
                          {chapter.title}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold text-muted-foreground">
                          Chapter notes · PDF
                        </span>
                      </span>
                      <ArrowRight
                        className="hidden size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground sm:block"
                        aria-hidden="true"
                      />
                    </Link>
                  </Card>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </NotesDirectory>
  );
}
