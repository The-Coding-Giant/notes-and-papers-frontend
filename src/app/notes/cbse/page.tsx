import Link from "@/components/shared/link";
import { ProsePage } from "@/components/shared/prose-page";
import { Card } from "@/components/ui/card";
import { CBSE_NOTES, CLASS_10_NOTES, class10Chapters } from "@/content/school-notes";
import { routes } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";

const description = "Browse NCERT-aligned CBSE notes by class, subject and chapter.";
export const metadata = buildMetadata({ title: CBSE_NOTES, path: routes.cbseNotes, description });

export default function CbseNotesPage() {
  return (
    <ProsePage
      title={CBSE_NOTES}
      path={routes.cbseNotes}
      intro={description}
      parents={[{ name: "Notes", path: routes.notes }]}
    >
      <Card className="p-4 sm:p-5">
        <h2 className="[&&]:mt-0">
          <Link href={routes.cbseClass10Notes}>{CLASS_10_NOTES}</Link>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {class10Chapters.length} chapters across five subjects
        </p>
      </Card>
    </ProsePage>
  );
}
