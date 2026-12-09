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
import type { GuideLink, GuidePaperCode } from "@/content/guides/types";
import { routes } from "@/lib/routes";
import { articleLd, buildMetadata, faqLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();

  const metadata = buildMetadata({
    title: guide.seoTitle ?? guide.title,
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

function PaperCodeTable({ rows }: { rows: readonly GuidePaperCode[] }) {
  return (
    <div className="max-w-full overflow-x-auto border-2 border-border" tabIndex={0} role="region" aria-label="RBSE paper code table">
      <table className="w-full min-w-max border-collapse text-left text-sm">
        <thead className="bg-muted">
          <tr>
            {["Code", "Subject", "Session", "Paper"].map((heading) => (
              <th key={heading} scope="col" className="px-3 py-2">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ code, subject, session, grade, href, label }) => (
            <tr key={href} className="border-t border-border">
              <th scope="row" className="whitespace-nowrap px-3 py-2">{code}</th>
              <td className="px-3 py-2">{subject}</td>
              <td className="whitespace-nowrap px-3 py-2">{session}</td>
              <td className="px-3 py-2">
                <Link href={href} aria-label={label}>Class {grade} paper</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
      {guide.faqs?.length ? <JsonLdScript data={faqLd([...guide.faqs])} /> : null}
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
              {guide.codeRows?.length ? <li><Link href="#paper-codes">Paper codes and PDFs</Link></li> : null}
              {guide.sections.map(({ heading, id }) => (
                <li key={id}>
                  <Link href={`#${id}`} className="inline-block py-1 underline-offset-4">
                    {heading}
                  </Link>
                </li>
              ))}
              {guide.faqs?.length ? <li><Link href="#guide-faq">Frequently asked questions</Link></li> : null}
            </ul>
          </nav>
        </Card>
        {guide.codeRows?.length ? (
          <section>
            <h2 id="paper-codes" className="scroll-mt-24">Paper codes and PDFs</h2>
            <PaperCodeTable rows={guide.codeRows} />
          </section>
        ) : null}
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
        {guide.faqs?.length ? (
          <section className="space-y-3">
            <h2 id="guide-faq" className="scroll-mt-24">Frequently asked questions</h2>
            {guide.faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="font-semibold">{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
        ) : null}
      </article>
      <aside aria-label="More study resources" className="mt-8 border-t-2 border-border">
        <GuideLinks title="Related papers" links={guide.papers} />
        {guide.notes?.length ? <GuideLinks title="Related chapter notes" links={guide.notes} /> : null}
        <GuideLinks title="Related guides" links={relatedGuides(guide)} />
      </aside>
    </ProsePage>
  );
}
