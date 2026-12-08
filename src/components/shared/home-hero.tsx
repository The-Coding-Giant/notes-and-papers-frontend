import { BookOpen, GraduationCap, School, Trophy } from "lucide-react";
import Link from "@/components/shared/link";
import { SearchBar } from "@/components/shared/search-bar";
import { routes } from "@/lib/routes";

/** Phones: four icon shortcuts under the search. */
const SHORTCUTS = [
  { label: "Notes", href: routes.notes, Icon: BookOpen, tone: "bg-primary" },
  { label: "RBSE", href: routes.rbse, Icon: School, tone: "bg-accent text-accent-foreground" },
  { label: "University", href: routes.universities, Icon: GraduationCap, tone: "bg-primary" },
  { label: "Exams", href: routes.exams, Icon: Trophy, tone: "bg-accent text-accent-foreground" },
];

/** Desktop: the popular shortcuts under the search. */
const POPULAR = [
  { label: "Class 9 Notes", href: "/notes/class-9" },
  { label: "Class 10 Notes", href: "/notes/class-10" },
  { label: "Class 11 Notes", href: "/notes/class-11" },
  { label: "Class 12 Notes", href: "/notes/class-12" },
  { label: "RBSE 10th", href: "/rajasthanboard/class-10" },
  { label: "RBSE 12th", href: "/rajasthanboard/class-12" },
  { label: "UNIRAJ B.Com", href: "/universities/rajasthan-university/bcom" },
  { label: "UNIRAJ B.Sc", href: "/universities/rajasthan-university/bsc" },
  { label: "UNIRAJ BCA", href: "/universities/rajasthan-university/bca" },
  { label: "RTU B.Tech", href: "/universities/rajasthan-technical-university" },
  { label: "Other Exams", href: "/exams" },
];

/** Phones: only a few of the popular shortcuts. */
const POPULAR_PHONE = ["Class 10 Notes", "Class 12 Notes", "RBSE 10th", "RBSE 12th", "UNIRAJ BCA", "RTU B.Tech"];

/**
 * The home hero, with one heading for every screen size.
 * Phones: short and simple (headline, one line, search, four icon shortcuts).
 * Desktop: the centred hero with the label, two buttons, the search and the popular shortcuts.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-3xl space-y-5 sm:space-y-4 sm:py-8 sm:text-center lg:py-10"
    >
      <p className="hidden items-center gap-2 border-2 border-border bg-card px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-hard-sm sm:inline-flex">
        <span className="size-2 bg-accent" aria-hidden="true" />
        Notes · PYQs · Previous Year Papers
      </p>

      <div className="space-y-2.5 sm:space-y-4">
        <h1
          id="hero-heading"
          className="font-display text-[2.7rem] uppercase leading-[0.95] tracking-tight sm:text-6xl sm:leading-none lg:text-7xl"
        >
          Notes <span className="text-accent">&amp;</span> PYQs Papers
        </h1>
        <p className="text-[15px] leading-relaxed text-muted-foreground sm:hidden">
          Free notes for Class 9–12 and previous year papers for boards, universities &amp; exams.
        </p>
        <p className="mx-auto hidden max-w-2xl text-base text-muted-foreground sm:block">
          Free chapter notes for Class 9, 10, 11 &amp; 12 and previous year question papers (PYQs) for RBSE, CBSE and
          other school boards, UNIRAJ, RTU Kota &amp; competitive exams.
        </p>
      </div>

      <div className="hidden flex-wrap items-center justify-center gap-3 sm:flex">
        <Link
          href={routes.notes}
          className="inline-flex h-12 items-center gap-2 border-2 border-border bg-primary px-6 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-hard transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg"
        >
          Notes · Class 9–12
        </Link>
        <Link
          href="/exams"
          className="inline-flex h-12 items-center gap-2 border-2 border-border bg-card px-6 text-sm font-bold uppercase tracking-wider text-foreground shadow-hard transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg"
        >
          Previous Year Papers
        </Link>
      </div>

      <div className="space-y-3 sm:mx-auto sm:max-w-2xl sm:pt-1">
        <SearchBar size="lg" stacked />
        <div className="hidden flex-wrap items-center justify-center gap-1.5 pt-1 sm:flex">
          <span className="text-xs font-bold uppercase text-muted-foreground">Popular:</span>
          {POPULAR.map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className="inline-flex items-center border-2 border-border bg-card px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide shadow-hard-sm transition-all hover:bg-primary"
            >
              {q.label}
            </Link>
          ))}
        </div>
      </div>

      <nav aria-label="Quick access" className="grid grid-cols-4 gap-2.5 sm:hidden">
        {SHORTCUTS.map(({ label, href, Icon, tone }) => (
          <Link
            key={label}
            href={href}
            className="flex flex-col items-center gap-2 border-2 border-border bg-card px-1 py-3 text-center shadow-hard-sm transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <span className={`grid size-11 place-items-center border-2 border-border shadow-hard-xs ${tone}`}>
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wide">{label}</span>
          </Link>
        ))}
      </nav>

      <div className="space-y-2 sm:hidden">
        <p className="text-[11px] font-black uppercase tracking-wider text-muted-foreground">Popular</p>
        <div className="flex flex-wrap gap-2">
          {POPULAR.filter((q) => POPULAR_PHONE.includes(q.label)).map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className="inline-flex min-h-9 items-center border-2 border-border bg-card px-3 text-xs font-bold shadow-hard-xs active:translate-x-0.5 active:translate-y-0.5"
            >
              {q.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
