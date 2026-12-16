import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { withoutStraySuffix } from "@/lib/stray-suffix";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdScript } from "@/components/shared/json-ld";
import { RbseYearList } from "@/components/shared/rbse-simple";
import { getExam } from "@/lib/api/public";
import {
  getRbseSubjectData,
} from "@/lib/rbse-channels";
import { routes, yearRange } from "@/lib/routes";
import { buildMetadata, collectionPageLd, faqLd, searchTitle } from "@/lib/seo";

const loadSubject = cache(async (classSlug: string, subjectSlug: string) => {
  const exam = await getExam("uni-rajasthanboard");
  if (!exam) return null;
  const data = getRbseSubjectData(exam, classSlug, subjectSlug);
  const grade = /^class-(\d+)$/.exec(classSlug)?.[1];
  const subject = subjectSlug === "sanskrit" ? "Sanskrit" : data.subjectMeta.name;
  const heading = [grade ? `RBSE Class ${grade}` : "RBSE", subject].join(" ");
  const range = yearRange(data.years.at(-1), data.years[0]);
  const formats = [...new Set(data.subtypeGroups.map(({ label }) => label.toLowerCase()))];
  const halfYearly = data.subtypeGroups
    .flatMap(({ yearGroups }) => yearGroups.flatMap(({ papers }) => papers))
    .filter(({ title }) => /\bhalf[- ]?yearly\b/i.test(title)).length;
  const title = !grade
    ? searchTitle(heading, "Model Papers PDF", "Model Papers")
    : halfYearly >= 2 && halfYearly * 2 >= data.totalPapers
      ? searchTitle(heading, "Half Yearly Question Papers", "Half Yearly Papers")
      : searchTitle(heading, "Question Papers PDF", "Papers PDF");
  const description = data.totalPapers
    ? `Browse ${data.totalPapers} ${heading} ${data.totalPapers === 1 ? "paper" : "papers"}${range ? ` (${range})` : ""}.${formats.length ? ` Available types: ${formats.join(", ")}.` : ""}`
    : `Browse the ${heading} paper archive for available exam PDFs.`;
  return { data, range, formats, title, description };
});

export async function generateRbseSubjectMetadata(classSlug: string, subjectSlug: string) {
  const result = await loadSubject(classSlug, subjectSlug);
  if (!result) return { title: "Papers unavailable", robots: { index: false } };
  return buildMetadata({
    title: result.title,
    description: result.description,
    path: `${routes.rbseChannel(classSlug)}/${subjectSlug}`,
    noindex: result.data.totalPapers <= 1,
  });
}

export async function RbseSubjectPageComponent({
  classSlug,
  subjectSlug,
}: {
  classSlug: string;
  subjectSlug: string;
}) {
  const result = await loadSubject(classSlug, subjectSlug);
  if (!result) {
    const base = withoutStraySuffix(subjectSlug);
    if (base && (await loadSubject(classSlug, base).catch(() => null))) {
      permanentRedirect(`/rajasthanboard/${classSlug}/${base}`);
    }
    notFound();
  }
  const { data, range, formats, description } = result;

  // If no papers match and subject doesn't exist in definitions
  if (data.totalPapers === 0 && data.subjectMeta.category === "other" && data.subjectMeta.slug !== "other") {
    const base = withoutStraySuffix(subjectSlug);
    const real = base ? await loadSubject(classSlug, base).catch(() => null) : null;
    if (real && real.data.totalPapers > 0) permanentRedirect(`/rajasthanboard/${classSlug}/${base}`);
    notFound();
  }

  const path = `/rajasthanboard/${classSlug}/${subjectSlug}`;
  const faqs = [
    {
      q: "Which years are available?",
      a: range
        ? `The dated ${data.subjectMeta.name} papers in this collection cover ${range}. Check the individual listings for the available years.`
        : "Check the date or session on each paper's page.",
    },
    {
      q: "What types of papers can I find here?",
      a: formats.length
        ? `This collection includes ${formats.join(", ")}. Each paper is listed under its recorded type.`
        : "No papers are listed for this subject yet. Try the class directory for other subjects.",
    },
    {
      q: "How can I practise with a paper?",
      a: "Choose a paper that matches your syllabus, then read the instructions on that copy before attempting it.",
    },
  ];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Rajasthan Board", path: "/rajasthanboard" },
    { name: data.classMeta.shortTitle, path: `/rajasthanboard/${classSlug}` },
    { name: data.subjectMeta.name, path },
  ];

  return (
    <div className="space-y-8">
      <Breadcrumbs items={crumbs} />

      <header className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-display uppercase tracking-tight leading-tight">
          RBSE {data.classMeta.shortTitle} {data.subjectMeta.name} Papers
        </h1>
        <p className="text-muted-foreground">{description}</p>
      </header>

      <RbseYearList groups={data.subtypeGroups} />

      <section aria-labelledby="subject-faq" className="max-w-4xl space-y-3 border-t-2 border-border pt-8">
        <h2 id="subject-faq" className="text-xl sm:text-2xl font-display uppercase tracking-wide">
          Questions
        </h2>
        <FaqAccordion faqs={faqs} />
      </section>

      <JsonLdScript
        data={[
          collectionPageLd(
            `RBSE ${data.classMeta.shortTitle} ${data.subjectMeta.name} Papers`,
            path,
            description,
          ),
          faqLd(faqs),
        ]}
      />
    </div>
  );
}
