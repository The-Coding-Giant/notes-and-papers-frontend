import { ArrowUpRight } from "lucide-react";
import Link from "@/components/shared/link";
import { JsonLdScript } from "@/components/shared/json-ld";
import { ProsePage } from "@/components/shared/prose-page";
import { Card } from "@/components/ui/card";
import { guides, GUIDES_DESCRIPTION, GUIDES_TITLE, readingMinutes } from "@/content/guides";
import { routes } from "@/lib/routes";
import { buildMetadata, collectionPageLd, itemListLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Study Guides for RBSE, PYQs and Exam Revision",
  description: GUIDES_DESCRIPTION,
  path: routes.guides,
});

export default function GuidesPage() {
  return (
    <ProsePage title={GUIDES_TITLE} path={routes.guides} intro={GUIDES_DESCRIPTION}>
      <JsonLdScript data={collectionPageLd(GUIDES_TITLE, routes.guides, GUIDES_DESCRIPTION)} />
      <JsonLdScript
        data={itemListLd(
          guides.map(({ title, slug }) => ({ name: title, path: routes.guide(slug) })),
        )}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {guides.map((guide) => (
          <Card
            key={guide.slug}
            className="has-focus-visible:border-primary transition-colors hover:border-primary"
          >
            <Link
              href={routes.guide(guide.slug)}
              className="flex h-full flex-col gap-2 p-4 [&&]:text-card-foreground [&&]:no-underline sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="[&&]:mt-0 [&&]:text-lg leading-snug">{guide.title}</h2>
                <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-link" />
              </div>
              <p className="text-sm text-muted-foreground">{guide.summary}</p>
              <p className="mt-auto pt-1 text-xs font-bold text-muted-foreground">
                {readingMinutes(guide)} min read
              </p>
            </Link>
          </Card>
        ))}
      </div>
    </ProsePage>
  );
}
