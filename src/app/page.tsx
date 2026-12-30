import Link from "@/components/shared/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Download,
  GraduationCap,
  School,
  Search,
} from "lucide-react";
import {
  UniversitiesSection,
  ExamsSection,
  LatestPapersSection,
} from "@/components/shared/home-sections";
import { HomeHero, homeDescription } from "@/components/shared/home-hero";
import { NoteCards } from "@/components/shared/note-cards";
import { buttonVariants } from "@/components/ui/button";
import { getExams, getLatestPapers, getUniversities, getUpdates, listNotes } from "@/lib/api/public";
import { getNavFlags } from "@/lib/api/nav-flags";
import { routes } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const revalidate = 604800;

export const metadata = buildMetadata({
  title: "Chapter Notes & Previous Year Papers (PYQ) PDF",
  description: homeDescription,
  path: "/",
  keywords: [
    "notes and pyqs",
    "notes and previous year papers",
    "previous year question papers",
    "pyq pdf download",
    "class 9 notes",
    "class 10 notes pdf",
    "class 11 notes pdf",
    "class 12 notes pdf",
    "class 9 notes all subjects",
    "class 10 notes all subjects",
    "class 11 notes all subjects",
    "class 12 notes all subjects",
    "chapter wise notes class 10",
    "chapter wise notes class 12",
    "science notes class 10",
    "maths notes class 10",
    "social science notes class 10",
    "physics notes class 12",
    "chemistry notes class 12",
    "biology notes class 12",
    "accountancy notes class 11",
    "cbse class 10 notes",
    "cbse class 12 notes",
    "rbse class 10 notes",
    "rbse class 12 notes",
    "rajasthan board notes",
    "ncert notes pdf",
    "board exam pyq class 10",
    "board exam pyq class 12",
    "cbse previous year question papers",
    "rbse previous year papers",
    "rbse 10th previous year papers",
    "rbse 12th question papers",
    "rbse half yearly paper",
    "rbse model papers",
    "school board question papers",
    "rajasthan university question papers",
    "uniraj question papers",
    "uniraj bcom question paper",
    "uniraj bca papers",
    "uniraj bsc question paper",
    "uniraj ba question paper",
    "rtu previous year papers",
    "rtu btech question papers",
    "upsc pyq",
    "ssc pyq",
    "notes and papers",
    "notesandpapers.in",
    "free pyq pdf download",
  ],
});

/**
 * Server-render the first copy (real links and content for search engines and no-JS visitors), then the
 * sections below refresh themselves from the JSON API once the page loads.
 * An unreachable API must not take the page down, so each fetch degrades to null.
 */
async function load() {
  const [uni, latest, exams, notes, updates] = await Promise.allSettled([
    getUniversities(),
    getLatestPapers(8),
    getExams(),
    listNotes({ size: 4 }),
    getUpdates(),
  ]);
  const news =
    updates.status === "fulfilled"
      ? updates.value.topics
          .flatMap((t) => t.items)
          .sort((a, b) => +new Date(b.published) - +new Date(a.published))
          .slice(0, 3)
      : [];
  return {
    university: uni.status === "fulfilled" ? uni.value : null,
    latest: latest.status === "fulfilled" ? latest.value : null,
    exams: exams.status === "fulfilled" ? exams.value : null,
    notes: notes.status === "fulfilled" ? notes.value.items : [],
    news,
  };
}

export default async function HomePage() {
  const { university, latest, exams, notes, news } = await load();
  const flags = await getNavFlags();

  // Dynamic paper counts from DB / API
  const rbseExam = exams?.find((e) => e.slug === "uni-rajasthanboard");
  const unirajUni = university?.find((u) => u.slug === "rajasthan-university");
  const rtuUni = university?.find((u) => u.slug === "rajasthan-technical-university");

  const rbseCount = rbseExam?.paper_count && rbseExam.paper_count > 0 ? rbseExam.paper_count : 1906;
  const unirajCount =
    unirajUni?.paper_count && unirajUni.paper_count > 0 ? unirajUni.paper_count : 2379;
  const rtuCount = rtuUni?.paper_count && rtuUni.paper_count > 0 ? rtuUni.paper_count : 2824;
  const examTotalCount =
    exams?.filter((e) => e.slug !== "uni-rajasthanboard").reduce((n, e) => n + e.paper_count, 0) ?? 0;

  return (
    <div className="space-y-8 sm:space-y-12 lg:space-y-16">
      <HomeHero />

      {/* RAJASTHAN 3 CORE CARDS */}
      <section
        aria-label="Rajasthan Core Portals"
        className="home-portals hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto w-full"
      >
        <Link
          href={routes.rbse}
          className="brutal brutal-hover flex flex-row items-center gap-3.5 p-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:gap-3 sm:p-5 bg-card border-2 border-border group shadow-none sm:shadow-hard"
        >
          <div className="flex shrink-0 items-center justify-between">
            <span className="grid size-11 place-items-center border-2 border-border bg-accent text-accent-foreground shadow-hard-sm">
              <School className="size-5" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline eyebrow border-2 border-border bg-primary/20 px-2 py-0.5 text-[10px] font-black">
              {rbseCount.toLocaleString("en-IN")} Papers
            </span>
          </div>
          <div className="min-w-0 flex-1 space-y-0.5 sm:mt-4 sm:space-y-1">
            <h2 className="text-lg font-bold leading-tight sm:font-display sm:text-2xl sm:font-normal sm:uppercase group-hover:text-link transition-colors">
              RBSE Board
            </h2>
            <p className="text-xs text-muted-foreground">
              Classes 9th to 12th · Model Papers
            </p>
          </div>
          <span className="hidden sm:inline-flex eyebrow mt-4 items-center gap-1 text-xs font-bold text-foreground">
            Browse Papers <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
          <ArrowRight className="size-5 shrink-0 text-muted-foreground sm:hidden" aria-hidden="true" />
        </Link>

        <Link
          href={routes.uniraj}
          className="brutal brutal-hover flex flex-row items-center gap-3.5 p-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:gap-3 sm:p-5 bg-card border-2 border-border group shadow-none sm:shadow-hard"
        >
          <div className="flex shrink-0 items-center justify-between">
            <span className="grid size-11 place-items-center border-2 border-border bg-primary text-primary-foreground shadow-hard-sm">
              <Building2 className="size-5" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline eyebrow border-2 border-border bg-primary/20 px-2 py-0.5 text-[10px] font-black">
              {unirajCount.toLocaleString("en-IN")} Papers
            </span>
          </div>
          <div className="min-w-0 flex-1 space-y-0.5 sm:mt-4 sm:space-y-1">
            <h2 className="text-lg font-bold leading-tight sm:font-display sm:text-2xl sm:font-normal sm:uppercase group-hover:text-link transition-colors">
              UNIRAJ Jaipur
            </h2>
            <p className="text-xs text-muted-foreground">
              B.Com, B.Sc, BCA, B.A, B.Ed &amp; PG
            </p>
          </div>
          <span className="hidden sm:inline-flex eyebrow mt-4 items-center gap-1 text-xs font-bold text-foreground">
            Browse Papers <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
          <ArrowRight className="size-5 shrink-0 text-muted-foreground sm:hidden" aria-hidden="true" />
        </Link>

        <Link
          href={routes.rtu}
          className="brutal brutal-hover flex flex-row items-center gap-3.5 p-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:gap-3 sm:p-5 bg-card border-2 border-border group shadow-none sm:shadow-hard"
        >
          <div className="flex shrink-0 items-center justify-between">
            <span className="grid size-11 place-items-center border-2 border-border bg-accent text-accent-foreground shadow-hard-sm">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline eyebrow border-2 border-border bg-primary/20 px-2 py-0.5 text-[10px] font-black">
              {rtuCount.toLocaleString("en-IN")} Papers
            </span>
          </div>
          <div className="min-w-0 flex-1 space-y-0.5 sm:mt-4 sm:space-y-1">
            <h2 className="text-lg font-bold leading-tight sm:font-display sm:text-2xl sm:font-normal sm:uppercase group-hover:text-link transition-colors">
              RTU Kota
            </h2>
            <p className="text-xs text-muted-foreground">
              B.Tech Engineering Semesters 1 to 8
            </p>
          </div>
          <span className="hidden sm:inline-flex eyebrow mt-4 items-center gap-1 text-xs font-bold text-foreground">
            Browse Papers <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
          <ArrowRight className="size-5 shrink-0 text-muted-foreground sm:hidden" aria-hidden="true" />
        </Link>

        {flags.notes ? (
          <Link
            href="/notes"
            className="brutal brutal-hover flex flex-row items-center gap-3.5 p-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:gap-3 sm:p-5 bg-card border-2 border-border group shadow-none sm:shadow-hard"
          >
            <div className="flex shrink-0 items-center justify-between">
              <span className="grid size-11 place-items-center border-2 border-border bg-primary text-primary-foreground shadow-hard-sm">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              <span className="hidden sm:inline eyebrow border-2 border-border bg-primary/20 px-2 py-0.5 text-[10px] font-black">
                Free
              </span>
            </div>
            <div className="min-w-0 flex-1 space-y-0.5 sm:mt-4 sm:space-y-1">
              <h2 className="text-lg font-bold leading-tight sm:font-display sm:text-2xl sm:font-normal sm:uppercase group-hover:text-link transition-colors">
                Notes
              </h2>
              <p className="text-xs text-muted-foreground">
                Chapter notes &amp; study material
              </p>
            </div>
            <span className="hidden sm:inline-flex eyebrow mt-4 items-center gap-1 text-xs font-bold text-foreground">
              Browse Notes <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <ArrowRight className="size-5 shrink-0 text-muted-foreground sm:hidden" aria-hidden="true" />
        </Link>
        ) : (
          <Link
            href={routes.exams}
            className="brutal brutal-hover flex flex-row items-center gap-3.5 p-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:gap-3 sm:p-5 bg-card border-2 border-border group shadow-none sm:shadow-hard"
          >
            <div className="flex shrink-0 items-center justify-between">
              <span className="grid size-11 place-items-center border-2 border-border bg-primary text-primary-foreground shadow-hard-sm">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              <span className="hidden sm:inline eyebrow border-2 border-border bg-primary/20 px-2 py-0.5 text-[10px] font-black">
                {examTotalCount > 0 ? `${examTotalCount.toLocaleString("en-IN")} Papers` : "Free"}
              </span>
            </div>
            <div className="min-w-0 flex-1 space-y-0.5 sm:mt-4 sm:space-y-1">
              <h2 className="text-lg font-bold leading-tight sm:font-display sm:text-2xl sm:font-normal sm:uppercase group-hover:text-link transition-colors">
                Competitive Exams
              </h2>
              <p className="text-xs text-muted-foreground">
                UPSC, SSC, GATE, NEET &amp; State Exams
              </p>
            </div>
            <span className="hidden sm:inline-flex eyebrow mt-4 items-center gap-1 text-xs font-bold text-foreground">
              Browse Exams <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <ArrowRight className="size-5 shrink-0 text-muted-foreground sm:hidden" aria-hidden="true" />
        </Link>
        )}
      </section>

      <LatestPapersSection initial={latest} />
      <section aria-labelledby="updates-heading" className="border-2 border-border bg-card p-4 shadow-hard-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 id="updates-heading" className="text-xl leading-none sm:text-3xl">Exam updates</h2>
            <p className="text-sm text-muted-foreground">
              Timetables, results and notices for RBSE, UNIRAJ, RTU and competitive exams, plus the papers we added last.
            </p>
          </div>
        </div>
        {news.length > 0 && (
          <ul className="mt-3 space-y-2 border-t-2 border-border pt-3">
            {news.map((n) => (
              <li key={n.url}>
                <a
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-start gap-1.5 text-sm font-semibold"
                >
                  {n.title}
                  <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                </a>
                {n.source && <p className="text-xs text-muted-foreground">{n.source}</p>}
              </li>
            ))}
          </ul>
        )}
        <Link href={routes.updates} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-3 w-full gap-2 sm:w-auto")}>
          View more <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
      {notes.length > 0 && (
        <section aria-labelledby="recent-notes-heading" className="space-y-4 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="recent-notes-heading" className="text-2xl leading-none sm:text-4xl lg:text-5xl">Recent notes</h2>
            <Link href={routes.notes} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2")}>
              All notes <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <NoteCards notes={notes} />
        </section>
      )}
      <div className="hidden sm:block">
        <UniversitiesSection initial={university} />
      </div>
      <ExamsSection initial={exams} />

      {/* HOW IT WORKS (Shown on desktop, hidden on mobile for clean quick access) */}
      <section aria-labelledby="how-heading" className="hidden md:block space-y-8">
        <div className="space-y-2">
          <p className="eyebrow inline-block bg-accent px-2 py-0.5 text-accent-foreground">
            Simple
          </p>
          <h2 id="how-heading" className="text-4xl sm:text-5xl">
            Three steps to your paper
          </h2>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              icon: Search,
              t: "Search or browse",
              d: "Type a subject, course or exam, or walk through courses and exams step by step.",
            },
            {
              n: "02",
              icon: BookOpen,
              t: "Open the paper",
              d: "See the year, session, paper code and other years of the same subject before you download.",
            },
            {
              n: "03",
              icon: Download,
              t: "Download free",
              d: "Log in once, then download. We take you straight back to the paper you wanted.",
            },
          ].map((s) => (
            <li key={s.n} className="brutal space-y-4 p-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-6xl leading-[1.2] text-muted-foreground/40">
                  {s.n}
                </span>
                <span className="grid size-12 place-items-center border-2 border-border bg-primary">
                  <s.icon className="size-6" aria-hidden="true" />
                </span>
              </div>
              <h3 className="text-lg font-bold uppercase">{s.t}</h3>
              <p className="text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section
        aria-labelledby="cta-heading"
        className="border-2 border-border bg-primary p-5 text-primary-foreground shadow-hard sm:p-7"
      >
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 id="cta-heading" className="text-2xl sm:text-3xl">
              Can&apos;t find your paper?
            </h2>
            <p className="hidden max-w-xl text-sm font-medium sm:block">
              Tell us which paper is missing, or upload one you have. Every upload is reviewed
              before it goes live.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Request a paper
            </Link>
            {flags.uploads && (
              <Link
                href="/upload"
                className={cn(buttonVariants({ size: "sm" }), "bg-foreground text-background")}
              >
                Upload a paper
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
