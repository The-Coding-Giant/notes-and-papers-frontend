import { notFound, permanentRedirect } from "next/navigation";
import { ExamDetailView, examPageMetadata } from "@/components/shared/exam-page";
import { parsePositiveInt, routes } from "@/lib/routes";

export const revalidate = 604800;
export const dynamicParams = true;

// Extra exam pages build on demand and cache via ISR rather than prebuilding at deploy time.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: PageProps<"/exams/[slug]/page/[page]">) {
  const { slug, page } = await props.params;
  const pageNum = parsePositiveInt(page, 0);
  if (pageNum < 1) return { title: "Exam not found", robots: { index: false } };
  return examPageMetadata(slug, pageNum);
}

export default async function ExamPaginatedPage(props: PageProps<"/exams/[slug]/page/[page]">) {
  const { slug, page } = await props.params;
  const pageNum = parsePositiveInt(page, 0);
  if (pageNum === 1) permanentRedirect(routes.exam(slug));
  if (pageNum < 1) notFound();
  return <ExamDetailView slug={slug} page={pageNum} />;
}
