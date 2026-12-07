import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLdScript } from "@/components/shared/json-ld";
import Link from "@/components/shared/link";
import { PdfPreview } from "@/components/shared/pdf-preview";
import { ProsePage } from "@/components/shared/prose-page";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  class10Chapters,
  class10Crumbs,
  getClass10Subject,
  getSchoolNote,
} from "@/content/school-notes";
import { getNote } from "@/lib/api/public";
import { noteDownloadUrl } from "@/lib/api/urls";
import { routes } from "@/lib/routes";
import { articleLd, buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const revalidate = 604800;
export const dynamicParams = true;

// Publish the editorial notes as HTML and keep database-only notes available on demand.
export function generateStaticParams() {
  return class10Chapters.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/notes/[slug]">) {
  const { slug } = await props.params;
  const chapter = getSchoolNote(slug);
  if (chapter) {
    return buildMetadata({
      title: `${chapter.title} | Class 10 Notes`,
      description: chapter.description,
      path: routes.note(chapter.slug),
      type: "article",
    });
  }
  const n = await getNote(slug);
  if (!n) return { title: "Note not found", robots: { index: false } };
  return buildMetadata({
    title: `${n.title} - Notes`,
    description:
      n.description ??
      `${n.title}: student notes${n.subject_name ? ` for ${n.subject_name}` : ""}. Free to read and download.`,
    path: `/notes/${slug}`,
    type: "article",
  });
}

export default async function NotePage(props: PageProps<"/notes/[slug]">) {
  const { slug } = await props.params;
  const chapter = getSchoolNote(slug);
  const subject = chapter && getClass10Subject(chapter.subject);
  if (chapter && subject) {
    const path = routes.note(chapter.slug);
    const article = articleLd({
      ...chapter,
      summary: chapter.description,
      path,
      author: "Nextoper Editorial Team",
    });
    const parents = [
      ...class10Crumbs,
      { name: subject.name, path: routes.cbseClass10Subject(subject.slug) },
    ];

    return (
      <ProsePage title={chapter.title} path={path} parents={parents}>
        <JsonLdScript data={{ ...article, inLanguage: chapter.language }} />
        <article aria-label={chapter.title} lang={chapter.language} className="space-y-5">
          <p className="text-sm text-muted-foreground">
            {subject.name}
            {chapter.book && ` · ${chapter.book}`}
          </p>
          <a
            href={noteDownloadUrl(slug)}
            className={cn(buttonVariants({ variant: "outline" }), "gap-2 [&&]:no-underline")}
          >
            <Download className="size-4" aria-hidden="true" /> Download PDF
          </a>
          {chapter.sections.length > 2 && (
            <nav aria-label="In this chapter" className="border-2 border-border bg-card p-4">
              <ul className="space-y-2">
                {chapter.sections.map(({ id, heading }) => (
                  <li key={id}>
                    <Link href={`#${id}`}>{heading}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {chapter.sections.map(({ id, heading, html }) => (
            <section key={id}>
              <h2 id={id} tabIndex={-1} className="scroll-mt-24">
                {heading}
              </h2>
              {/* Source markup is limited to structural tags during import. */}
              <div
                className="mt-3 space-y-3 overflow-x-auto [&_h3]:mt-4 [&_h3]:font-bold [&_h4]:font-semibold [&_ol>li]:list-decimal [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </section>
          ))}
        </article>
        <p className="border-t-2 border-border pt-4 text-sm text-muted-foreground">
          Adapted from <a href={chapter.sourceUrl}>Nextoper’s chapter notes</a>.
        </p>
      </ProsePage>
    );
  }
  const n = await getNote(slug);
  if (!n) notFound();

  return (
    <article className="space-y-6">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Notes", path: "/notes" },
          { name: n.title, path: `/notes/${slug}` },
        ]}
      />
      <header className="space-y-3">
        <h1 className="text-5xl sm:text-6xl">{n.title}</h1>
        <div className="flex flex-wrap gap-2">
          {n.course_name && <Badge tone="primary">{n.course_name}</Badge>}
          {n.subject_name && <Badge>{n.subject_name}</Badge>}
        </div>
        {n.description && <p className="max-w-2xl text-muted-foreground">{n.description}</p>}
        <a
          href={noteDownloadUrl(slug)}
          className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
        >
          <Download className="size-4" aria-hidden="true" /> Download PDF
        </a>
      </header>
      <PdfPreview slug={`note-${slug}`} title={n.title} src={noteDownloadUrl(slug, true)} />
    </article>
  );
}
