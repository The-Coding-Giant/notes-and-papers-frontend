import { notFound } from "next/navigation";
import Link from "@/components/shared/link";
import { JsonLdScript } from "@/components/shared/json-ld";
import { ProsePage } from "@/components/shared/prose-page";
import {
  class10Chapters,
  class10Crumbs,
  class10Subjects,
  getClass10Subject,
} from "@/content/school-notes";
import { routes } from "@/lib/routes";
import { buildMetadata, itemListLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return class10Subjects.map(({ slug }) => ({ subject: slug }));
}

type Props = { params: Promise<{ subject: string }> };

export async function generateMetadata({ params }: Props) {
  const subject = getClass10Subject((await params).subject);
  if (!subject) notFound();
  return buildMetadata({
    title: `CBSE Class 10 ${subject.name} Notes`,
    description: `Read concise NCERT-aligned Class 10 ${subject.name} notes organised by chapter, with downloadable PDFs.`,
    path: routes.cbseClass10Subject(subject.slug),
  });
}

export default async function Class10SubjectPage({ params }: Props) {
  const subject = getClass10Subject((await params).subject);
  if (!subject) notFound();

  const chapters = class10Chapters.filter((chapter) => chapter.subject === subject.slug);
  const books = [...new Set(chapters.map((chapter) => chapter.book))];

  return (
    <ProsePage
      title={`Class 10 ${subject.name} Notes`}
      path={routes.cbseClass10Subject(subject.slug)}
      parents={class10Crumbs}
    >
      <JsonLdScript
        data={itemListLd(
          chapters.map(({ slug, title }) => ({ name: title, path: routes.note(slug) })),
        )}
      />
      {books.map((book) => (
        <section key={book}>
          <h2>{book || "Chapters"}</h2>
          <ul className="mt-3 space-y-2">
            {chapters
              .filter((chapter) => chapter.book === book)
              .map((chapter) => (
                <li key={chapter.slug}>
                  <Link href={routes.note(chapter.slug)} lang={chapter.language}>
                    {chapter.title}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </ProsePage>
  );
}
