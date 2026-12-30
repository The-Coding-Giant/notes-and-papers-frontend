import { ArrowUpRight } from "lucide-react";
import Link from "@/components/shared/link";
import { JsonLdScript } from "@/components/shared/json-ld";
import { ShowMoreList } from "@/components/shared/show-more-list";
import { ProsePage } from "@/components/shared/prose-page";
import { getLatestPapers, getUpdates } from "@/lib/api/public";
import { paperHref, routes } from "@/lib/routes";
import { buildMetadata, collectionPageLd, itemListLd } from "@/lib/seo";

export const revalidate = 1800;

const TITLE = "Exam Updates: Timetables, Results and New Papers";
const DESCRIPTION =
  "Recent exam news for RBSE, UNIRAJ, RTU and competitive exams, with links to the previous year papers we have just added.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: routes.updates });

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function UpdatesPage() {
  const [{ topics }, latest] = await Promise.all([
    getUpdates(),
    getLatestPapers(16).catch(() => null),
  ]);
  const shown = topics.filter((t) => t.items.length > 0);
  const papers = latest?.items ?? [];

  return (
    <ProsePage
      title={TITLE}
      path={routes.updates}
      intro="Timetables, results and notices for the exams our papers are for, in one place. Headlines link to the publisher's own page."
    >
      <JsonLdScript data={collectionPageLd(TITLE, routes.updates, DESCRIPTION)} />
      {papers.length > 0 && (
        <JsonLdScript data={itemListLd(papers.map((p) => ({ name: p.title, path: paperHref(p) })))} />
      )}

      <section aria-labelledby="new-papers" className="space-y-3">
        <h2 id="new-papers">New papers added</h2>
        <p className="text-muted-foreground">
          The most recent previous year papers on the site. Use them to see how a question paper is built before an exam.
        </p>
        <ShowMoreList
          className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 [&_li]:m-0 [&_li]:list-none [&_li]:p-0"
          items={papers.map((p) => (
            <Link
              key={p.slug}
              href={paperHref(p)}
              className="flex h-full items-center border-2 border-border bg-card p-3 text-sm no-underline shadow-hard-sm hover:bg-primary/20"
            >
              {p.title}
            </Link>
          ))}
        />
      </section>

      {shown.map((topic) => (
        <section key={topic.key} aria-labelledby={`t-${topic.key}`} className="space-y-3">
          <h2 id={`t-${topic.key}`}>{topic.label}: latest news</h2>
          <ShowMoreList
            className="m-0 list-none space-y-2 p-0 [&_li]:ml-0 [&_li]:list-none [&_li>div]:border-b [&_li>div]:border-border [&_li>div]:pb-2"
            items={topic.items.map((item) => (
              <div key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-start gap-1.5 font-semibold"
                >
                  {item.title}
                  <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0" />
                </a>
                <p className="text-xs text-muted-foreground">
                  {item.source}
                  {item.source ? " · " : ""}
                  {dateFormat.format(new Date(item.published))}
                </p>
              </div>
            ))}
          />
        </section>
      ))}

      <section aria-labelledby="about-updates" className="space-y-2">
        <h2 id="about-updates">About this page</h2>
        <p className="text-muted-foreground">
          The news headlines come from other publishers and are refreshed every half hour. We only show the headline,
          the publisher and the date. For the final word on a timetable, result or admit card, check the board or
          university notice. Notes &amp; Papers is an independent student resource and is not affiliated with any board,
          university or exam body.
        </p>
      </section>
    </ProsePage>
  );
}
