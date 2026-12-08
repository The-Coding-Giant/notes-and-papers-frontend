import { ArrowRight, BookOpen, Building2, GraduationCap, Library, School, Trophy } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLdScript } from "@/components/shared/json-ld";
import Link from "@/components/shared/link";
import { Card } from "@/components/ui/card";
import { routes } from "@/lib/routes";
import { buildMetadata, collectionPageLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Explore Notes & Previous Year Papers by Board, University & Exam",
  description:
    "Pick your board, university or exam: RBSE and other school boards, UNIRAJ, RTU Kota, competitive exams, plus Class 9-12 notes and study guides.",
  path: "/explore",
});

const PORTALS = [
  { href: routes.rbse, title: "RBSE Board", text: "Class 9th to 12th papers", Icon: School, tone: "bg-accent text-accent-foreground" },
  { href: routes.notes, title: "Notes · Class 9–12", text: "Chapter notes with PDFs", Icon: BookOpen, tone: "bg-primary" },
  { href: routes.uniraj, title: "UNIRAJ Jaipur", text: "UG & PG previous year papers", Icon: GraduationCap, tone: "bg-accent text-accent-foreground" },
  { href: routes.rtu, title: "RTU Kota", text: "B.Tech & engineering papers", Icon: Building2, tone: "bg-primary" },
  { href: routes.exams, title: "Competitive Exams", text: "UPSC, SSC, banking and more", Icon: Trophy, tone: "bg-accent text-accent-foreground" },
  { href: routes.boards, title: "All School Boards", text: "CBSE, RBSE and other boards", Icon: School, tone: "bg-primary" },
  { href: routes.universities, title: "All Universities", text: "Every university and course", Icon: Library, tone: "bg-accent text-accent-foreground" },
  { href: routes.guides, title: "Study Guides", text: "Exam preparation guides", Icon: BookOpen, tone: "bg-primary" },
] as const;

export default function ExplorePage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Explore", path: "/explore" },
        ]}
      />
      <header className="space-y-2">
        <h1 className="font-display text-3xl uppercase leading-tight tracking-tight sm:text-5xl">Explore</h1>
        <p className="max-w-2xl text-muted-foreground">Pick your board, university or exam to find notes and previous year papers.</p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {PORTALS.map(({ href, title, text, Icon, tone }) => (
          <li key={href}>
            <Card className="group border-2 border-border transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard">
              <Link href={href} className="flex items-center gap-3.5 p-3.5 sm:p-5">
                <span className={`grid size-11 shrink-0 place-items-center border-2 border-border shadow-hard-xs ${tone}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg uppercase leading-tight tracking-wide sm:text-xl">{title}</span>
                  <span className="block text-xs font-medium text-muted-foreground sm:text-sm">{text}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Card>
          </li>
        ))}
      </ul>
      <JsonLdScript
        data={collectionPageLd("Explore Notes & Previous Year Papers", "/explore", "Boards, universities, exams, notes and study guides.")}
      />
    </div>
  );
}
