import { ExamDetailView, examPageMetadata } from "@/components/shared/exam-page";
import { prebuiltPaths } from "@/lib/static-params";

export const revalidate = 604800;

// Built at deploy time on Vercel/Render (see src/lib/static-params.ts); other exams build on first visit.
export async function generateStaticParams() {
  return (await prebuiltPaths("exams")).filter((p) => p.length === 2).map((p) => ({ slug: p[1] }));
}

export async function generateMetadata(props: PageProps<"/exams/[slug]">) {
  const { slug } = await props.params;
  return examPageMetadata(slug, 1);
}

export default async function ExamPage(props: PageProps<"/exams/[slug]">) {
  const { slug } = await props.params;
  return <ExamDetailView slug={slug} page={1} />;
}
