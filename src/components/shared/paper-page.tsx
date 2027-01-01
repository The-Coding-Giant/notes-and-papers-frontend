import Link from "@/components/shared/link";
import { notFound, permanentRedirect } from "next/navigation";
import { withoutStraySuffix } from "@/lib/stray-suffix";
import { Clock, Download } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdScript } from "@/components/shared/json-ld";
import { BookmarkButton } from "@/components/shared/bookmark-button";
import { PaperPractice } from "@/components/shared/paper-practice";
import { PaperList } from "@/components/shared/paper-list";
import { PaperDownloadLink } from "@/components/shared/paper-download-link";
import { ReportDialog } from "@/components/shared/report-dialog";
import { TrackOnMount } from "@/components/shared/tracker";
import { getFallbackLatestPapers, getPaper, getPaperRedirect } from "@/lib/api/public";
import type { PaperSummary } from "@/lib/api/types";
import { kindLabel, paperContext, paperHref, routes, subjectHref } from "@/lib/routes";
import { cleanPreviewExcerpt } from "@/lib/sanitize-preview";
import { AdSlot } from "@/components/shared/ad-slot";
import { rbseClassGuide, rbseCodeGuide, rbseSubjectGuide } from "@/content/guides/rbse-guide-paths";
import { boardPaperInfo, buildMetadata, faqLd, learningResourceLd, paperMeta } from "@/lib/seo";
import { getRbseSubjectBySlug, matchRbseSubject } from "@/lib/rbse-channels";

export async function paperMetadata(slug: string) {
  const p = await getPaper(slug);
  if (!p) return { title: "Paper not found", robots: { index: false } };
  const m = paperMeta(p);
  return buildMetadata({
    title: m.title,
    description: m.description,
    path: paperHref(p),
    type: "article",
    keywords: p.meta_keywords,
    noindex: p.indexable === false || (!p.file_available && !p.article?.about.trim() && !cleanPreviewExcerpt(p.content_excerpt)),
  });
}

/**
 * Renders a paper. `canonical` is the URL the current route serves; when the paper belongs somewhere else
 * (exam papers live under /exams/<exam>/<slug>) the visitor gets a permanent redirect to the canonical URL.
 */
export async function PaperPage({
  slug,
  canonical,
}: {
  slug: string;
  canonical: "paper" | { exam: string };
}) {
  const p = await getPaper(slug);
  if (!p) {
    const moved = await getPaperRedirect(slug);
    if (moved) permanentRedirect(routes.paper(moved.new_slug));
    const base = withoutStraySuffix(slug);
    const real = base ? await getPaper(base).catch(() => null) : null;
    if (real) permanentRedirect(paperHref(real));
    notFound();
  }
  const here = canonical === "paper" ? routes.paper(slug) : routes.examPaper(canonical.exam, slug);
  if (paperHref(p) !== here) permanentRedirect(paperHref(p));
  const selfPath = paperHref(p);
  const m = paperMeta(p);
  const board = boardPaperInfo(p);
  const halfYearly = board && /half[- ]?yearly/i.test(board.type) ? board : null;
  const boardGuide = halfYearly ? rbseClassGuide(halfYearly.cls) : undefined;
  const subjectGuide = halfYearly ? rbseSubjectGuide(halfYearly.cls, halfYearly.subject) : undefined;
  const ready = p.file_available;

  const isCourse = Boolean(p.course_slug && p.term_slug);
  const uniName = p.university_name ?? "";
  const uniSlug = p.university_slug ?? "";
  const topic = p.subject_name ?? p.title;
  const cleanedExcerpt = cleanPreviewExcerpt(p.content_excerpt);

  const hasRelated = p.other_years.length > 0 || p.related.length > 0;
  let fallbackPapers: PaperSummary[] = [];
  if (!hasRelated) {
    try {
      const latest = await getFallbackLatestPapers(8);
      fallbackPapers = (latest.items ?? []).filter((item) => item.slug !== slug).slice(0, 6);
    } catch {
      fallbackPapers = [];
    }
  }
  const quickAnswer = [
    board
      ? [
          board.session ? 'Academic session ' + board.session + '.' : '',
          board.examDate ? 'Exam date ' + board.examDate + '.' : '',
          board.code ? 'Match paper code ' + board.code + ' with your timetable.' : '',
        ].filter(Boolean).join(' ')
      : [p.subject_name || p.title, isCourse ? paperContext(p) : p.exam_name, uniName, p.session || p.year]
          .filter(Boolean).join(' | ') + '.',
    !board && p.paper_code ? 'Check your syllabus for code ' + p.paper_code + '.' : '',
    ready ? 'A free account may be required to download the PDF.' : 'The PDF is unavailable.',
  ].filter(Boolean).join(' ');
  const updatedOn = new Date(p.updated_at);
  const faqs = [
    ...(p.article?.faqs ?? []),
    {
      q: 'How do I identify this paper?',
      a: quickAnswer,
    },
    ...(ready ? [{
      q: 'Can I download the PDF on my phone?',
      a: 'Choose Download PDF. If asked to sign in, use a free account. Look in your browser downloads for the saved file.',
    }] : []),
  ];
  // For RBSE Board papers, detect nested Class & Subject for rich breadcrumbs
  let rbseClassSlug: string | null = null;
  let rbseClassTitle: string | null = null;
  if (p.exam_slug === "uni-rajasthanboard") {
    const scan = `${p.section ?? ""} ${p.title}`;
    if (/class\s*10/i.test(scan)) {
      rbseClassSlug = "class-10";
      rbseClassTitle = "Class 10th Secondary";
    } else if (/class\s*12/i.test(scan)) {
      rbseClassSlug = "class-12";
      rbseClassTitle = "Class 12th Sr. Secondary";
    } else if (/class\s*11/i.test(scan)) {
      rbseClassSlug = "class-11";
      rbseClassTitle = "Class 11th";
    } else if (/class\s*9/i.test(scan)) {
      rbseClassSlug = "class-9";
      rbseClassTitle = "Class 9th";
    }
  }
  const rbseSubj = rbseClassSlug
    ? getRbseSubjectBySlug(matchRbseSubject(p.title, p.paper_code ?? undefined))
    : null;

  const crumbs = isCourse
    ? [
        { name: "Home", path: "/" },
        {
          name: uniName || "Universities",
          path: uniSlug ? routes.university(uniSlug) : routes.universities,
        },
        { name: p.course_name!, path: routes.course(uniSlug, p.course_slug!) },
        { name: m.label, path: routes.term(uniSlug, p.course_slug!, p.term_slug!) },
        { name: p.subject_name ?? "Paper", path: subjectHref(p) },
        { name: p.year ? String(p.year) : "Paper", path: selfPath },
      ]
    : p.exam_slug === "uni-rajasthanboard" && rbseClassSlug && rbseSubj
      ? [
          { name: "Home", path: "/" },
          { name: "Rajasthan Board (RBSE)", path: routes.exam(p.exam_slug) },
          { name: rbseClassTitle!, path: `/rajasthanboard/${rbseClassSlug}` },
          {
            name: rbseSubj.name,
            path: `/rajasthanboard/${rbseClassSlug}/${rbseSubj.slug}`,
          },
          { name: p.title, path: selfPath },
        ]
      : [
          { name: "Home", path: "/" },
          { name: "Exams", path: routes.exams },
          ...(p.exam_slug
            ? [{ name: p.exam_name ?? p.exam_slug, path: routes.exam(p.exam_slug) }]
            : []),
          { name: p.title, path: selfPath },
        ];

  const metadataDetails = (
    <dl className="grid grid-cols-2 border-2 border-border bg-card shadow-hard sm:grid-cols-3 lg:grid-cols-5 [&>div]:border-b-2 [&>div]:border-r-2 [&>div]:border-border [&>div]:p-3.5 sm:[&>div]:p-5">
      {[
        ["Year", p.year ? String(p.year) : null],
        ["Session", p.session],
        ["Paper code", halfYearly?.code ? null : p.paper_code],
        ["Language", p.language],
        ["Type", kindLabel(p.kind)],
        ["Pages", p.pages ? String(p.pages) : null],
      ]
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <div key={k}>
            <dt className="eyebrow text-muted-foreground">{k}</dt>
            <dd className="mt-1 break-words text-base font-bold sm:mt-2 sm:font-display sm:text-3xl sm:font-normal sm:uppercase sm:leading-[1.2]">
              {v}
            </dd>
          </div>
        ))}
    </dl>
  );

  return (
    <article className="space-y-8 sm:space-y-20">
      <TrackOnMount type="resource_view" paperSlug={slug} />
      <Breadcrumbs items={crumbs} />

      <header className="flex flex-col gap-5 sm:gap-8">
        <div className="space-y-3 sm:space-y-4">
          <p className="eyebrow inline-block bg-accent px-2 py-0.5 text-accent-foreground">
            {kindLabel(p.kind)}
            {p.year ? ` · ${p.year}` : ""}
          </p>
          <h1 className="max-w-6xl text-2xl sm:text-5xl lg:text-7xl break-words leading-tight">
            {m.h1}
          </h1>
          <p className="text-sm sm:text-xl text-muted-foreground">
            {paperContext(p)}
            {isCourse && uniName ? ` · ${uniName}` : ""}
          </p>
          {halfYearly?.code && (
            <p className="text-sm font-semibold sm:text-base">
              Paper code: {halfYearly.code} (Class {halfYearly.cls}{halfYearly.subject ? ` ${halfYearly.subject}` : ""})
            </p>
          )}
        </div>

        <div className="order-3 hidden sm:order-2 sm:block">{metadataDetails}</div>
        <details className="order-3 border border-border bg-card p-3 sm:hidden">
          <summary className="cursor-pointer py-2 text-sm font-bold">Paper details</summary>
          {metadataDetails}
        </details>

        <a
          href="#download"
          className="dl-wiggle order-4 inline-flex min-h-12 w-full items-center justify-center gap-2 border-2 border-border bg-primary px-4 py-2 text-sm font-bold uppercase text-primary-foreground shadow-hard sm:w-auto"
        >
          <Download className="size-5 shrink-0" aria-hidden="true" />
          Jump to download
        </a>
      </header>

      <section aria-labelledby="about-heading" className="max-w-3xl space-y-3">
        <h2 id="about-heading" className="text-xl sm:text-3xl">About this paper</h2>
        <p className="leading-relaxed [overflow-wrap:anywhere]">{quickAnswer}</p>
        <p className="text-sm text-muted-foreground">
          Updated{" "}
          <time dateTime={updatedOn.toISOString().slice(0, 10)}>
            {updatedOn.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </time>
        </p>
      </section>

      {p.article && (
        <section aria-labelledby="overview-heading" className="max-w-5xl space-y-6">
          <h2 id="overview-heading" className="text-2xl sm:text-3xl">
            What this paper covers
          </h2>
          <div className="space-y-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {p.article.about.split(/\n\s*\n/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          {p.article.pattern && (
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Exam pattern</h3>
              <p className="leading-relaxed text-muted-foreground">{p.article.pattern}</p>
            </div>
          )}
          {p.article.topics.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Topics covered</h3>
              <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
                {p.article.topics.map((t) => (
                  <li key={t} className="ml-5 list-disc text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {(p.article.questions?.length ?? 0) > 0 && (
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Questions from this paper</h3>
              <ol className="space-y-2">
                {p.article.questions!.map((x) => (
                  <li key={x.q} className="ml-5 list-decimal text-muted-foreground">
                    <span className="text-foreground">{x.q}</span>
                    {x.marks ? <span className="text-sm"> ({x.marks} {x.marks === "1" ? "mark" : "marks"})</span> : null}
                    {x.a ? (
                      <span className="mt-1 block border-l-4 border-primary pl-3 text-sm">
                        <strong className="text-foreground">Answer given in the paper:</strong> {x.a}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {p.article.tips.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">How to practise with it</h3>
              <ol className="space-y-1.5">
                {p.article.tips.map((t) => (
                  <li key={t} className="ml-5 list-decimal text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      <AdSlot kind="banner" />

      <PaperPractice paper={p} />

      <p className="max-w-5xl text-sm text-muted-foreground">
        The paper belongs to its respective owner. Owners can ask us to remove it from the Contact page.
      </p>

      {cleanedExcerpt && (
        <details className="max-w-5xl border-b border-border pb-4">
          <summary className="cursor-pointer py-2">
            <h2 id="excerpt-heading" className="inline text-lg sm:text-2xl">
              From the paper
            </h2>
          </summary>
          <blockquote
            lang={/[ऀ-ॿ]/.test(cleanedExcerpt) ? "hi" : undefined}
            className="whitespace-pre-line border-2 border-border bg-card p-5 shadow-hard-sm text-sm leading-relaxed"
          >
            {cleanedExcerpt}
          </blockquote>
        </details>
      )}

      <section
        id="download"
        aria-label="Download paper"
        className="scroll-mt-24 overflow-hidden border border-border bg-card shadow-hard-sm sm:border-2 sm:shadow-hard-lg"
      >
        <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-2xl uppercase leading-none tracking-wider sm:text-3xl text-foreground">
                  {ready ? "Download this PDF" : "PDF Unavailable"}
                </h2>
                {p.pages && (
                  <span className="border-2 border-border bg-accent px-2 py-0.5 text-xs font-bold uppercase text-accent-foreground shadow-hard-sm">
                    {p.pages} Pages
                  </span>
                )}
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                {ready
                  ? "Save a copy for offline practice. You may need to sign in with a free account."
                  : "This listing contains paper details. A downloadable PDF is currently unavailable."}
              </p>
            </div>

          </div>

          {/* ACTION BUTTON GROUP */}
          <div className="flex flex-col gap-2.5 sm:min-w-[240px]">
            {ready ? (
              <PaperDownloadLink slug={slug} />
            ) : (
              <div className="inline-flex h-13 sm:h-14 w-full items-center justify-center gap-2.5 border-2 border-border bg-muted px-7 text-xs sm:text-sm font-bold uppercase tracking-wide text-muted-foreground">
                <Clock className="size-4.5 shrink-0" aria-hidden="true" />
                <span>PDF unavailable</span>
              </div>
            )}

          </div>
        </div>
      </section>

      {boardGuide && (
        <aside aria-labelledby="paper-study-guides" className="max-w-4xl space-y-3 border-2 border-border bg-card p-4">
          <h2 id="paper-study-guides" className="text-xl">Half-yearly study guides</h2>
          <ul className="space-y-2">
            <li><Link href={boardGuide} className="text-link underline">Class {halfYearly?.cls} half-yearly paper codes and PDFs</Link></li>
            {subjectGuide && <li><Link href={subjectGuide} className="text-link underline">How to practise this subject</Link></li>}
            <li><Link href={rbseCodeGuide} className="text-link underline">Find an RBSE paper by code</Link></li>
          </ul>
        </aside>
      )}

      <AdSlot kind="banner" />

      {p.other_years.length > 0 && (
        <section aria-labelledby="years-heading" className="space-y-6">
          <h2 id="years-heading" className="text-3xl sm:text-4xl">
            {isCourse ? `More papers for ${topic}` : "More from this exam"}
          </h2>
          <PaperList papers={p.other_years} />
        </section>
      )}

      {p.related.length > 0 && (
        <section aria-labelledby="related-heading" className="space-y-6">
          <h2 id="related-heading" className="text-3xl sm:text-4xl">
            Related papers
          </h2>
          <PaperList papers={p.related} />
        </section>
      )}

      <AdSlot kind="native" />

      {!hasRelated && fallbackPapers.length > 0 && (
        <section aria-labelledby="recent-heading" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="hidden eyebrow bg-primary px-2.5 py-1 text-primary-foreground font-bold tracking-wider shadow-hard-sm sm:inline-block">
                Keep Practicing
              </span>
              <h2
                id="recent-heading"
                className="text-3xl sm:text-4xl font-display uppercase tracking-wider"
              >
                Recent Question Papers
              </h2>
            </div>
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 border-2 border-border bg-card px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-foreground shadow-hard-sm hover:bg-primary hover:shadow-hard transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              Browse All Papers →
            </Link>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            Explore recent question papers added across university courses and exam categories.
          </p>
          <PaperList papers={fallbackPapers} />
        </section>
      )}

      <details open className="max-w-5xl border-b border-border pb-4">
        <summary className="cursor-pointer py-2">
          <h2 id="faq-heading" className="inline text-lg sm:text-2xl">
            Questions
          </h2>
        </summary>
        <FaqAccordion faqs={faqs} />
      </details>

      {/* SUGGESTIONS & NEXT STEPS */}
      <section className="space-y-4 sm:space-y-5">
        <div className="space-y-1">
          <span className="hidden eyebrow bg-primary px-2.5 py-1 text-primary-foreground font-bold tracking-wider shadow-hard-sm sm:inline-block">
            Keep Practicing
          </span>
          <h2 className="text-2xl sm:text-3xl font-display uppercase tracking-wider">
            More papers
          </h2>
          <p className="hidden text-sm text-muted-foreground sm:block">
            Explore more question papers, syllabus streams, and exam collections.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={subjectHref(p)}
            className="inline-flex items-center gap-2 border-2 border-border bg-card px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground shadow-hard-sm transition-all hover:bg-primary hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5"
          >
            {isCourse ? `All ${topic} question papers →` : `All ${p.exam_name ?? "exam"} papers →`}
          </Link>
          {isCourse && p.university_slug && p.course_slug && (
            <Link
              href={routes.course(p.university_slug, p.course_slug)}
              className="inline-flex items-center gap-2 border-2 border-border bg-card px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground shadow-hard-sm transition-all hover:bg-primary hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5"
            >
              All Semesters of {p.course_name} →
            </Link>
          )}
          <Link
            href="/search"
            className="inline-flex items-center gap-2 border-2 border-border bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-hard-sm transition-all hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5"
          >
            Search More Papers →
          </Link>
        </div>
      </section>

      <JsonLdScript data={[learningResourceLd(p, m.title, m.description), faqLd(faqs)]} />
    </article>
  );
}
