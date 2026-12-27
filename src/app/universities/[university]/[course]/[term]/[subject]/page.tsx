import { HubIntro } from "@/components/shared/hub-intro";
import Link from "@/components/shared/link";
import { notFound, permanentRedirect } from "next/navigation";
import { withoutStraySuffix } from "@/lib/stray-suffix";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { EmptyState } from "@/components/shared/empty-state";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdScript } from "@/components/shared/json-ld";
import { PaperList } from "@/components/shared/paper-list";
import { subjectIntro } from "@/lib/catalog-intros";
import { getSubject, getTerm } from "@/lib/api/public";
import type { PaperSummary } from "@/lib/api/types";
import { paperHref, routes, yearRange } from "@/lib/routes";
import { buildMetadata, collectionPageLd, faqLd, itemListLd, subjectMeta } from "@/lib/seo";
import { prebuiltPaths } from "@/lib/static-params";

export const revalidate = 2592000;
export const dynamicParams = true;

// Prebuild up to 1,000 subject pages at deploy time on Vercel; remaining subject pages build on first visit via ISR.
export async function generateStaticParams() {
  return (await prebuiltPaths("subjects"))
    .filter((p) => p.length === 5)
    .slice(0, 1000)
    .map((p) => ({ university: p[1], course: p[2], term: p[3], subject: p[4] }));
}

type Props = PageProps<"/universities/[university]/[course]/[term]/[subject]">;

export async function generateMetadata(props: Props) {
  const { university, course, term, subject } = await props.params;
  const s = await getSubject(university, course, term, subject);
  if (!s) return { title: "Not found", robots: { index: false } };
  const m = subjectMeta(s);
  return buildMetadata({
    title: m.title,
    description: m.description,
    path: routes.subject(university, course, term, subject),
    noindex: s.papers.length <= 1,
    keywords: [
      `${s.subject.name} question papers`,
      `${s.subject.name} pyq pdf`,
      `${s.course.name} ${s.subject.name}`,
      `${s.university.name} ${s.subject.name}`,
    ],
  });
}

/** Group newest-first so the page reads as a year-by-year list. */
function byYear(papers: PaperSummary[]) {
  const groups = new Map<string, PaperSummary[]>();
  for (const p of papers) {
    const key = p.year ? String(p.year) : "Other";
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }
  return [...groups.entries()].sort(
    ([a], [b]) => Number(b) - Number(a) || (a === "Other" ? 1 : -1),
  );
}

export default async function SubjectPage(props: Props) {
  const { university, course, term, subject } = await props.params;
  const s = await getSubject(university, course, term, subject);
  if (!s) {
    const base = withoutStraySuffix(subject);
    if (base && (await getSubject(university, course, term, base).catch(() => null))) {
      permanentRedirect(routes.subject(university, course, term, base));
    }
    notFound();
  }
  const m = subjectMeta(s);
  const path = routes.subject(university, course, term, subject);
  const intro = subjectIntro(s);
  const siblings = s.term.subject_count > 1
    ? (await getTerm(university, course, term).catch(() => null))?.subjects ?? []
    : [];
  const related = siblings
    .filter(({ slug, paper_count }) => slug !== subject && paper_count > 0)
    .slice(0, 3);
  const range = yearRange(s.subject.year_min, s.subject.year_max);

  const faqs = [
    {
      q: `How many years of ${s.subject.name} question papers are available?`,
      a: `We have ${s.papers.length} ${s.subject.name} papers for ${s.course.name} ${m.label}${range ? ` covering ${range}` : ""}.`,
    },
    {
      q: `Can I download ${s.subject.name} question papers for free?`,
      a: "Yes. Every paper can be viewed online and downloaded as a PDF at no cost.",
    },
    {
      q: `Which university are these ${s.subject.name} papers from?`,
      a: `They are previous year examination papers of ${s.university.name} for ${s.course.name} ${m.label}.`,
    },
  ];

  return (
    <div className="space-y-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Universities", path: routes.universities },
          { name: s.university.name, path: routes.university(university) },
          { name: s.course.name, path: routes.course(university, course) },
          { name: m.label, path: routes.term(university, course, term) },
          { name: s.subject.name, path },
        ]}
      />
      <header className="space-y-4">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl break-words leading-tight">{m.h1}</h1>
        <p className="max-w-3xl text-muted-foreground" data-catalog-intro>{intro.text}</p>
        {intro.newest && (
          <p className="max-w-3xl text-sm">
            Most recent listing: <Link className="text-link underline" href={paperHref(intro.newest)}>{intro.newest.title}</Link>
          </p>
        )}
        {related.length > 0 && (
          <p className="max-w-3xl text-sm">
            Related subjects:{" "}
            {related.map(({ slug, name }, index) => (
              <span key={slug}>
                {index > 0 && " · "}
                <Link className="text-link underline" href={routes.subject(university, course, term, slug)}>{name}</Link>
              </span>
            ))}
          </p>
        )}
      </header>

      {s.papers.length === 0 ? (
        <EmptyState
          title="No papers yet"
          description="No papers have been published for this subject yet. Try the search or browse another subject."
        />
      ) : (
        byYear(s.papers).map(([year, papers]) => (
          <section key={year} aria-labelledby={`y-${year}`} className="space-y-3">
            <h2 id={`y-${year}`} className="text-3xl sm:text-4xl">
              {year}
            </h2>
            <PaperList papers={papers} />
          </section>
        ))
      )}

      <HubIntro path={path} />

      <section aria-labelledby="faq-heading" className="space-y-3">
        <h2 id="faq-heading" className="text-3xl sm:text-4xl">
          Frequently asked questions
        </h2>
        <FaqAccordion faqs={faqs} />
      </section>

      <JsonLdScript
        data={[
          collectionPageLd(m.h1, path, m.description),
          itemListLd(s.papers.map((p) => ({ name: p.title, path: paperHref(p) }))),
          faqLd(faqs),
        ]}
      />
    </div>
  );
}
