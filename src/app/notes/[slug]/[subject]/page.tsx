import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import Link from "@/components/shared/link";
import { JsonLdScript } from "@/components/shared/json-ld";
import { NotesDirectory } from "@/components/shared/notes-directory";
import { Card } from "@/components/ui/card";
import { getSchoolClass, schoolClasses, schoolClassCrumbs } from "@/content/school-notes";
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
    <NotesDirectory title={title} path={path} parents={schoolClassCrumbs(grade)}>
      <JsonLdScript
        data={[
          collectionPageLd(title, path, description),
          itemListLd(chapters.map(({ slug, title }) => ({ name: title, path: routes.note(slug) }))),
        ]}
      />
      {books.map((book) => (
        <section key={book} className="space-y-3">
          <h2 className="text-xl sm:text-3xl">{book || "Chapter notes"}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {chapters
              .filter((chapter) => chapter.book === book)
              .map((chapter) => (
                <li key={chapter.slug}>
                  <Card className="h-full transition-colors hover:border-primary">
                    <Link
                      href={routes.note(chapter.slug)}
                      lang={chapter.language}
                      className="flex min-h-14 items-center gap-3 p-3 font-semibold sm:p-4"
                    >
                      <FileText className="size-5 shrink-0 text-link" aria-hidden="true" />
                      <span className="min-w-0 break-words">{chapter.title}</span>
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
