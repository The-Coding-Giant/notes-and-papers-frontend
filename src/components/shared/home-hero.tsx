import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  FileText,
  GraduationCap,
  School,
  Sparkles,
  Trophy,
} from "lucide-react";
import Link from "@/components/shared/link";
import { SearchBar } from "@/components/shared/search-bar";
import { schoolClasses } from "@/content/school-notes";
import { routes } from "@/lib/routes";

export type HeroVariant = "poster" | "dark" | "app";

interface HeroProps {
  papers: number;
  rbse: number;
  uniraj: number;
  rtu: number;
  exams: number;
}

const nf = new Intl.NumberFormat("en-IN");
const notesTotal = () => schoolClasses.reduce((n, c) => n + c.chapters.length, 0);
const rounded = (n: number) => nf.format(Math.floor(n / 100) * 100);

const SUBTITLE =
  "Free chapter notes for Class 9, 10, 11 & 12 and previous year question papers (PYQs) for RBSE, CBSE, UNIRAJ, RTU Kota & competitive exams.";

function Stats({ papers, className }: { papers: number; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] font-semibold uppercase tracking-wide sm:text-xs ${className ?? ""}`}>
      <li className="inline-flex items-center gap-1.5">
        <FileText className="size-3.5" aria-hidden="true" />
        {rounded(papers)}+ papers
      </li>
      <li className="inline-flex items-center gap-1.5">
        <BookOpen className="size-3.5" aria-hidden="true" />
        {notesTotal()} chapter notes
      </li>
      <li className="inline-flex items-center gap-1.5">
        <BadgeCheck className="size-3.5" aria-hidden="true" />
        100% free
      </li>
    </ul>
  );
}

/** A: yellow poster panel, icon shortcuts underneath. */
function Poster(p: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-3xl space-y-4 sm:space-y-6">
      <div className="relative overflow-hidden border-2 border-border bg-primary p-5 shadow-hard sm:p-9 sm:text-center">
        <BookOpen className="pointer-events-none absolute -right-5 -top-4 size-28 rotate-12 text-foreground/10 sm:size-44" aria-hidden="true" />
        <GraduationCap className="pointer-events-none absolute -bottom-7 -left-5 size-24 -rotate-12 text-foreground/10 sm:size-36" aria-hidden="true" />
        <div className="relative space-y-4 sm:space-y-5">
          <p className="inline-flex items-center gap-2 border-2 border-border bg-background px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider shadow-hard-xs sm:text-xs">
            <span className="size-2 bg-accent" aria-hidden="true" />
            Notes · PYQs · Class 9–12 · University
          </p>
          <h1 id="hero-heading" className="font-display text-[2.7rem] uppercase leading-[0.95] tracking-tight text-foreground sm:text-6xl sm:leading-none lg:text-7xl">
            Notes <span className="text-accent">&amp;</span>
            <br className="sm:hidden" /> PYQs Papers
          </h1>
          <p className="max-w-xl text-[15px] font-medium leading-relaxed text-foreground/80 sm:mx-auto sm:text-base">{SUBTITLE}</p>
          <div className="sm:mx-auto sm:max-w-2xl">
            <SearchBar size="lg" stacked buttonClassName="bg-foreground text-background hover:bg-foreground/90" />
          </div>
        </div>
      </div>
      <nav aria-label="Quick access" className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {[
          { label: "Notes", href: routes.notes, Icon: BookOpen, tone: "bg-primary" },
          { label: "RBSE", href: routes.rbse, Icon: School, tone: "bg-accent text-accent-foreground" },
          { label: "University", href: routes.universities, Icon: GraduationCap, tone: "bg-primary" },
          { label: "Exams", href: routes.exams, Icon: Trophy, tone: "bg-accent text-accent-foreground" },
        ].map(({ label, href, Icon, tone }) => (
          <Link
            key={label}
            href={href}
            className="flex flex-col items-center gap-2 border-2 border-border bg-card px-1 py-3 text-center shadow-hard-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5 sm:py-4"
          >
            <span className={`grid size-11 place-items-center border-2 border-border shadow-hard-xs sm:size-12 ${tone}`}>
              <Icon className="size-5 sm:size-6" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wide sm:text-xs">{label}</span>
          </Link>
        ))}
      </nav>
      <Stats papers={p.papers} className="justify-center text-muted-foreground [&_svg]:text-foreground" />
    </section>
  );
}

/** B: dark panel, the headline on a yellow block, scrolling class cards. */
function Dark(p: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-3xl space-y-4 sm:space-y-6">
      <div className="relative overflow-hidden border-2 border-border bg-foreground p-5 text-background shadow-hard sm:p-9">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:14px_14px]"
          aria-hidden="true"
        />
        <div className="relative space-y-4 sm:space-y-5">
          <p className="inline-flex items-center gap-1.5 bg-primary px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-primary-foreground sm:text-xs">
            <Sparkles className="size-3.5" aria-hidden="true" /> Free · Clean · Watermark-free
          </p>
          <h1 id="hero-heading" className="font-display text-[2.6rem] uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Notes <span className="text-accent">&amp;</span>{" "}
            <span className="inline-block bg-primary px-2 text-primary-foreground">PYQs Papers</span>
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-background/80 sm:text-base">{SUBTITLE}</p>
          <SearchBar size="lg" stacked buttonClassName="bg-primary text-primary-foreground" />
          <Stats papers={p.papers} className="text-background/70" />
        </div>
      </div>
      <div className="-mx-3.5 flex gap-3 overflow-x-auto px-3.5 pb-2 sm:mx-0 sm:px-0">
        {schoolClasses.map(({ grade, chapters }) => (
          <Link
            key={grade}
            href={routes.schoolNotes(grade)}
            className="flex w-36 shrink-0 flex-col gap-3 border-2 border-border bg-card p-3.5 shadow-hard-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard sm:flex-1"
          >
            <span className="grid size-10 place-items-center border-2 border-border bg-primary shadow-hard-xs">
              <BookOpen className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-xl uppercase leading-none">Class {grade}</span>
              <span className="mt-1 block text-xs font-semibold text-muted-foreground">{chapters.length} chapter notes</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "RBSE", n: p.rbse, href: routes.rbse, Icon: School },
          { label: "UNIRAJ", n: p.uniraj, href: routes.uniraj, Icon: GraduationCap },
          { label: "RTU", n: p.rtu, href: routes.rtu, Icon: Building2 },
        ].map(({ label, n, href, Icon }) => (
          <Link key={label} href={href} className="flex items-center gap-2 border-2 border-border bg-card px-2.5 py-2.5 shadow-hard-xs">
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-xs font-black uppercase">{label}</span>
              <span className="block text-[11px] text-muted-foreground">{nf.format(n)} papers</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** C: app style: a question, the search, big tap tiles with counts. */
function App(p: HeroProps) {
  const tiles = [
    ...schoolClasses.map(({ grade, chapters }) => ({
      key: `n${grade}`,
      title: `Class ${grade} Notes`,
      text: `${chapters.length} chapters`,
      href: routes.schoolNotes(grade),
      Icon: BookOpen,
      tone: "bg-primary",
    })),
    { key: "rbse", title: "RBSE Papers", text: `${nf.format(p.rbse)} papers`, href: routes.rbse, Icon: School, tone: "bg-accent text-accent-foreground" },
    { key: "uni", title: "University", text: `${nf.format(p.uniraj + p.rtu)} papers`, href: routes.universities, Icon: GraduationCap, tone: "bg-accent text-accent-foreground" },
  ];
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-3xl space-y-5 sm:space-y-7">
      <div className="space-y-3 sm:text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">What are you studying today?</p>
        <h1 id="hero-heading" className="font-display text-[2.6rem] uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
          Notes <span className="text-accent">&amp;</span> PYQs Papers
        </h1>
        <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:mx-auto sm:text-base">{SUBTITLE}</p>
      </div>
      <div className="sm:mx-auto sm:max-w-2xl">
        <SearchBar size="lg" stacked />
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {tiles.map(({ key, title, text, href, Icon, tone }) => (
          <li key={key}>
            <Link
              href={href}
              className="group flex h-full items-center gap-2.5 border-2 border-border bg-card p-2.5 shadow-hard-sm sm:gap-3 sm:p-3 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5"
            >
              <span className={`grid size-10 shrink-0 place-items-center border-2 border-border shadow-hard-xs sm:size-11 ${tone}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-tight">{title}</span>
                <span className="block text-[11px] font-semibold text-muted-foreground">{text}</span>
              </span>
              <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:block" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={routes.exams}
        className="flex items-center justify-between gap-3 border-2 border-border bg-primary px-4 py-3.5 shadow-hard transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg"
      >
        <span className="flex items-center gap-3">
          <span className="grid size-10 place-items-center border-2 border-border bg-background shadow-hard-xs">
            <Trophy className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-black uppercase tracking-wide">Competitive exams</span>
            <span className="block text-[11px] font-semibold">{nf.format(p.exams)} papers · UPSC, SSC, GATE and more</span>
          </span>
        </span>
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>
      <Stats papers={p.papers} className="justify-center text-muted-foreground [&_svg]:text-foreground" />
    </section>
  );
}

export function HomeHero({ variant, ...counts }: HeroProps & { variant: HeroVariant }) {
  if (variant === "dark") return <Dark {...counts} />;
  if (variant === "app") return <App {...counts} />;
  return <Poster {...counts} />;
}
