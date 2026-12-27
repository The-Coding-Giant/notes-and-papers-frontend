import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLdScript } from "@/components/shared/json-ld";
import Link from "@/components/shared/link";
import { NoteDownloadLink } from "@/components/shared/note-download-link";
import { NotesDirectory } from "@/components/shared/notes-directory";
import { RbseCardGrid } from "@/components/shared/rbse-simple";
import {
  getSchoolClass,
  getSchoolNote,
  notesCrumbs,
  schoolChapterDescription,
  schoolChapterTitle,
  schoolChapterTopics,
  schoolChapters,
  schoolClassCrumbs,
  schoolClassDescription,
  schoolClasses,
  schoolSubjectName,
} from "@/content/school-notes";
import { getNote } from "@/lib/api/public";
import { routes } from "@/lib/routes";
import { absoluteUrl, articleLd, buildMetadata, collectionPageLd, itemListLd } from "@/lib/seo";

export const revalidate = 604800;
export const dynamicParams = true;

export function generateStaticParams() {
  return [...schoolClasses, ...schoolChapters].map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const schoolClass = getSchoolClass(slug);
  if (schoolClass) {
    return buildMetadata({
      title: schoolClass.title,
      description: schoolClassDescription(schoolClass),
      path: routes.schoolNotes(schoolClass.grade),
    });
  }
  const chapter = getSchoolNote(slug);
  if (chapter) {
    const metadata = buildMetadata({
      title: schoolChapterTitle(chapter),
      description: schoolChapterDescription(chapter),
      path: routes.note(chapter.slug),
      type: "article",
    });
    return {
      ...metadata,
      openGraph: {
        ...metadata.openGraph,
        type: "article",
        locale: chapter.language.replace("-", "_"),
        publishedTime: chapter.datePublished,
        modifiedTime: chapter.dateModified,
        section: schoolSubjectName(chapter.subject),
        tags: [
          `Class ${chapter.grade}`,
          schoolSubjectName(chapter.subject),
          ...schoolChapterTopics(chapter),
        ],
      },
    };
  }

  const note = await getNote(slug);
  if (!note) return { title: "Note not found", robots: { index: false } };
  return buildMetadata({
    title: `${note.title} - Notes`,
    description: note.description ?? `${note.title}: free notes to read and download.`,
    path: routes.note(slug),
    type: "article",
  });
}

function ClassNotes({ schoolClass }: { schoolClass: (typeof schoolClasses)[number] }) {
  const { grade, title, subjects } = schoolClass;
  const path = routes.schoolNotes(grade);

  return (
    <NotesDirectory
      title={title}
      path={path}
      parents={notesCrumbs}
      intro={`${subjects.length} subjects · ${schoolClass.chapters.length} chapter notes. Pick your subject.`}
    >
      <JsonLdScript
        data={[
          collectionPageLd(title, path, schoolClassDescription(schoolClass)),
          itemListLd(
            subjects.map(({ slug, name }) => ({ name, path: routes.schoolSubject(grade, slug) })),
          ),
        ]}
      />
      <RbseCardGrid
        icon="subject"
        noun="chapter note"
        cta="Open notes"
        items={subjects.map(({ slug, name, count }) => ({
          href: routes.schoolSubject(grade, slug),
          name,
          count,
          badge: `Class ${grade}`,
          tag: "Notes",
        }))}
      />
    </NotesDirectory>
  );
}

function NotePdf({ slug, title, href }: { slug: string; title: string; href?: string }) {
  return (
    <section
      id="download"
      aria-labelledby="note-download-heading"
      className="scroll-mt-24 overflow-hidden border border-border bg-card shadow-hard-sm sm:border-2 sm:shadow-hard"
    >
      <div className="grid gap-4 border-b-2 border-border bg-muted/30 p-4 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex min-w-0 items-center gap-3">
          <FileText className="size-6 shrink-0" aria-hidden="true" />
          <h2 id="note-download-heading" className="text-xl sm:text-3xl">
            Chapter PDF
          </h2>
        </div>
        <NoteDownloadLink slug={slug} title={title} href={href} />
      </div>
    </section>
  );
}

export default async function NotePage(props: PageProps<"/notes/[slug]">) {
  const { slug } = await props.params;
  const schoolClass = getSchoolClass(slug);
  if (schoolClass) return <ClassNotes schoolClass={schoolClass} />;

  const chapter = getSchoolNote(slug);
  if (chapter) {
    const subject = schoolSubjectName(chapter.subject);
    const path = routes.note(chapter.slug);
    const description = schoolChapterDescription(chapter);
    const fullTitle = `Class ${chapter.grade} ${subject}: ${chapter.title}`;
    const hindi = chapter.language === "hi-IN";
    const practiceLabel = hindi ? "अभ्यास के प्रश्न" : "Check your understanding";
    const subjectPath = routes.schoolSubject(chapter.grade, chapter.subject);
    const article = articleLd({
      ...chapter,
      title: schoolChapterTitle(chapter),
      summary: description,
      path,
      author: "Notes & Papers Editorial Team",
    });
    const crumbs = [
      { name: "Home", path: routes.home },
      ...schoolClassCrumbs(chapter.grade),
      { name: subject, path: subjectPath },
      { name: chapter.title, path },
    ];

    return (
      <article className="min-w-0 space-y-8 sm:space-y-12">
        <Breadcrumbs items={crumbs} />
        <JsonLdScript
          data={{
            ...article,
            "@type": ["Article", "LearningResource"],
            inLanguage: chapter.language,
            about: { "@type": "Thing", name: subject },
            educationalLevel: `Class ${chapter.grade}`,
            learningResourceType: "Study notes",
            educationalUse: "Revision",
            teaches: schoolChapterTopics(chapter),
            isAccessibleForFree: true,
            isPartOf: {
              "@type": "CollectionPage",
              name: `${subject} Notes`,
              url: absoluteUrl(subjectPath),
            },
          }}
        />
        <header className="max-w-6xl space-y-3 sm:space-y-4">
          <Link
            href={routes.schoolNotes(chapter.grade)}
            className="eyebrow inline-block bg-accent px-2 py-0.5 text-accent-foreground"
          >
            Class {chapter.grade} Notes
          </Link>
          <h1
            lang={chapter.language}
            className="break-words text-2xl leading-tight sm:text-5xl lg:text-7xl"
          >
            {chapter.title}
          </h1>
          <p className="text-sm text-muted-foreground sm:text-xl">
            <Link href={subjectPath} className="underline-offset-4 hover:underline">
              {subject}
            </Link>
            {chapter.book && ` · ${chapter.book}`}
          </p>
          <p lang={chapter.language} className="max-w-3xl text-base leading-relaxed sm:text-xl">
            {chapter.description}
          </p>
          <div className="flex flex-wrap gap-x-5 text-sm font-bold">
            <Link href="#practice" className="inline-flex min-h-11 items-center underline underline-offset-4">
              {hindi ? "अभ्यास करें" : "Try the questions"}
            </Link>
            <Link href="#download" className="inline-flex min-h-11 items-center underline underline-offset-4">
              {hindi ? "पीडीएफ डाउनलोड करें" : "Jump to PDF"}
            </Link>
          </div>
        </header>

        {chapter.sections.length > 2 && (
          <details className="max-w-5xl border-2 border-border bg-card p-4 shadow-hard-sm">
            <summary className="cursor-pointer font-bold">{hindi ? "इस पाठ में" : "On this page"}</summary>
            <ol className="mt-3 grid list-inside list-decimal gap-2 text-sm sm:grid-cols-2">
              {chapter.sections.map(({ id, heading }) => (
                <li key={id}>
                  <Link
                    href={`#${id}`}
                    className="text-link underline-offset-4 hover:underline"
                    lang={chapter.language}
                  >
                    {heading}
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        )}

        <div lang={chapter.language} className="max-w-3xl space-y-8 leading-relaxed [overflow-wrap:anywhere] sm:text-lg">
          {chapter.sections.map(({ id, heading, body }) => (
            <section
              key={id}
              aria-labelledby={id}
              className="min-w-0 space-y-3 border-b border-border/60 pb-6"
            >
              <h2 id={id} tabIndex={-1} className="scroll-mt-24 break-words text-xl sm:text-3xl">
                {heading}
              </h2>
              {body.split(/\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </section>
          ))}
          <section aria-labelledby="practice" className="space-y-4">
            <h2 id="practice" className="scroll-mt-24 text-xl sm:text-3xl">{practiceLabel}</h2>
            {chapter.practice.map(({ q, a }, index) => (
              <div key={q} className="border-2 border-border bg-card p-4 shadow-hard-sm">
                <p className="font-semibold">{index + 1}. {q}</p>
                <details className="mt-2">
                  <summary className="cursor-pointer py-3 text-sm font-bold text-link">
                    {hindi ? "उत्तर और व्याख्या" : "Answer and explanation"}
                  </summary>
                  <p className="whitespace-pre-line border-t border-border/40 pt-3">{a}</p>
                </details>
              </div>
            ))}
          </section>
        </div>
        <NotePdf slug={slug} title={fullTitle} href={routes.schoolPdf(slug, chapter.dateModified)} />
        <footer className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          <p>Notes &amp; Papers · AI-assisted revision notes · Updated {chapter.dateModified}</p>
          <p>
            The earlier edition referenced{" "}
            <a href={chapter.previousSourceUrl} rel="noopener noreferrer" className="text-link underline">Nextoper</a>.
            {" "}<Link href={routes.contact} className="text-link underline">Suggest a correction</Link>
          </p>
        </footer>
      </article>
    );
  }

  const note = await getNote(slug);
  if (!note) notFound();

  return (
    <article className="space-y-8 sm:space-y-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: routes.home },
          ...notesCrumbs,
          { name: note.title, path: routes.note(slug) },
        ]}
      />
      <header className="max-w-6xl space-y-3">
        <h1 className="break-words text-2xl leading-tight sm:text-5xl lg:text-7xl">{note.title}</h1>
        {(note.course_name || note.subject_name) && (
          <p className="text-sm text-muted-foreground sm:text-xl">
            {[note.course_name, note.subject_name].filter(Boolean).join(" · ")}
          </p>
        )}
        {note.description && (
          <p className="max-w-5xl leading-relaxed text-muted-foreground">{note.description}</p>
        )}
      </header>
      <NotePdf slug={slug} title={note.title} />
    </article>
  );
}
