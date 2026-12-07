import Link from "@/components/shared/link";
import { JsonLdScript } from "@/components/shared/json-ld";
import { ProsePage } from "@/components/shared/prose-page";
import { Card } from "@/components/ui/card";
import {
  CLASS_10_NOTES,
  cbseNoteCrumbs,
  class10Chapters,
  class10Subjects,
} from "@/content/school-notes";
import { routes } from "@/lib/routes";
import { buildMetadata, itemListLd } from "@/lib/seo";

const description =
  "Read concise NCERT-aligned Class 10 notes for Mathematics, Science, Social Science, English and Hindi.";
export const metadata = buildMetadata({
  title: CLASS_10_NOTES,
  path: routes.cbseClass10Notes,
  description,
});

export default function Class10NotesPage() {
  return (
    <ProsePage
      title={CLASS_10_NOTES}
      path={routes.cbseClass10Notes}
      intro={description}
      parents={cbseNoteCrumbs}
    >
      <JsonLdScript
        data={itemListLd(
          class10Subjects.map(({ slug, name }) => ({
            name,
            path: routes.cbseClass10Subject(slug),
          })),
        )}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {class10Subjects.map(({ slug, name }) => (
          <Card key={slug} className="p-4 sm:p-5">
            <h2 className="[&&]:mt-0">
              <Link href={routes.cbseClass10Subject(slug)}>{name}</Link>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {class10Chapters.filter((chapter) => chapter.subject === slug).length} chapter notes
            </p>
          </Card>
        ))}
      </div>
    </ProsePage>
  );
}
