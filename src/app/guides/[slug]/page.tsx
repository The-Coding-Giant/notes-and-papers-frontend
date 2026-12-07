import { notFound } from "next/navigation";
import { JsonLdScript } from "@/components/shared/json-ld";
import Link from "@/components/shared/link";
import { ProsePage } from "@/components/shared/prose-page";
import { Card } from "@/components/ui/card";
import {
  getGuide,
  GUIDE_AUTHOR,
  guides,
  GUIDES_TITLE,
  readingMinutes,
  relatedGuides,
} from "@/content/guides";
import type { GuideLink } from "@/content/guides/types";
import { routes } from "@/lib/routes";
import { articleLd, buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const metadata = buildMetadata({
    title: guide.title,
    description: guide.summary,
    path: routes.guide(guide.slug),
    type: "article",
  });

  return {
    ...metadata,
    authors: [{ name: GUIDE_AUTHOR }],
  };
}

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

function GuideLinks({ title, links }: { title: string; links: readonly GuideLink[] }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="underline-offset-4">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const path = routes.guide(guide.slug);

  return (
    <ProsePage
      title={guide.title}
      path={path}
      parents={[{ name: GUIDES_TITLE, path: routes.guides }]}
    >
      <JsonLdScript data={articleLd({ ...guide, path, author: GUIDE_AUTHOR })} />
      <article aria-label={guide.title} className="space-y-6">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">{GUIDE_AUTHOR}</p>
          <p>
            Published{" "}
            <time dateTime={guide.datePublished}>
              {dateFormat.format(new Date(guide.datePublished))}
            </time>
          </p>
          <p>
            Last reviewed:{" "}
            <time dateTime={guide.dateModified}>
              {dateFormat.format(new Date(guide.dateModified))}
            </time>
          </p>
          <p>{readingMinutes(guide)} min read</p>
        </div>
        <p>{guide.introduction}</p>
        <Card className="bg-muted/30 p-4 sm:p-5">
          <nav aria-labelledby="guide-contents">
            <h2 id="guide-contents" className="[&&]:mt-0">
              On this page
            </h2>
            <ul className="mt-2 space-y-1">
              {guide.sections.map(({ heading, id }) => (
                <li key={id}>
                  <Link href={`#${id}`} className="inline-block py-1 underline-offset-4">
                    {heading}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Card>
        {guide.sections.map(({ id, heading, paragraphs, subsections }) => (
          <section key={id} className="space-y-3">
            <h2 id={id} tabIndex={-1} className="scroll-mt-24">
              {heading}
            </h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {subsections?.map((subsection) => (
              <div key={subsection.heading} className="space-y-3">
                <h3 className="mt-5 font-semibold">{subsection.heading}</h3>
                {subsection.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </section>
        ))}
      </article>
      <aside aria-label="More study resources" className="mt-8 border-t-2 border-border">
        <GuideLinks title="Related papers" links={guide.papers} />
        <GuideLinks title="Related guides" links={relatedGuides(guide)} />
      </aside>
    </ProsePage>
  );
}
