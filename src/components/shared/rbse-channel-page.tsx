import { cache } from "react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdScript } from "@/components/shared/json-ld";
import { RbseCardGrid, subjectCards } from "@/components/shared/rbse-simple";
import Link from "@/components/shared/link";
import { rbseClassGuide } from "@/content/guides/rbse-guide-paths";
import { rbseIntro } from "@/lib/catalog-intros";
import { yearRange } from "@/lib/routes";
import { getExam } from "@/lib/api/public";
import { getRbseChannelData } from "@/lib/rbse-channels";
import { buildMetadata, collectionPageLd, faqLd, searchTitle } from "@/lib/seo";

const loadChannel = cache(async (channelSlug: string) => {
  const exam = await getExam("uni-rajasthanboard");
  if (!exam) return null;
  const channelData = getRbseChannelData(exam, channelSlug);
  const range = yearRange(channelData.years.at(-1), channelData.years[0]);
  const kinds = [...new Set(channelData.subtypeGroups.filter(({ count }) => count > 0).map(({ label }) => label.toLowerCase()))];
  const grade = /^class-(\d+)$/.exec(channelSlug)?.[1];
  const title = grade ? searchTitle(`RBSE Class ${grade}`, "Previous Year Question Papers", "Question Papers PDF") : "RBSE Model Papers and Blueprints";
  const description = `Browse ${channelData.totalPapers} ${grade ? `RBSE Class ${grade}` : "RBSE model"} papers${range ? ` (${range})` : ""}.${kinds.length ? ` Find ${kinds.join(", ")} by subject.` : ""}`;
  return { channelData, range, kinds, grade, title, description };
});

export async function generateRbseChannelMetadata(channelSlug: string) {
  const result = await loadChannel(channelSlug);
  if (!result) return { title: "Papers unavailable", robots: { index: false } };
  return buildMetadata({
    title: result.title,
    description: result.description,
    path: `/rajasthanboard/${channelSlug}`,
    noindex: result.channelData.totalPapers === 0,
  });
}

export async function RbseChannelPageComponent({ channelSlug }: { channelSlug: string }) {
  const result = await loadChannel(channelSlug);
  if (!result) notFound();
  const { channelData, range, kinds, grade, description } = result;
  const faqs = [
    {
      q: "What papers are available?",
      a: `This directory lists ${channelData.totalPapers} papers${range ? ` with dated entries covering ${range}` : ""}.${kinds.length ? ` Types include ${[...new Set(kinds)].join(", ")}.` : ""}`,
    },
    {
      q: "How do I choose a paper?",
      a: "Select your subject, then compare the session and paper type. Use the instructions printed on the selected paper to plan a practice attempt.",
    },
  ];
  const guide = grade ? rbseClassGuide(grade) : undefined;
  const path = `/rajasthanboard/${channelSlug}`;

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Rajasthan Board", path: "/rajasthanboard" },
          { name: channelData.meta.shortTitle, path },
        ]}
      />

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-tight leading-tight">
          {channelData.meta.title}
        </h1>
        {guide ? (
          <p className="max-w-3xl text-muted-foreground" data-catalog-intro>
            {rbseIntro({
              label: channelData.meta.shortTitle,
              papers: channelData.totalPapers,
              subjects: channelData.subjects.length,
              range,
              groups: channelData.subtypeGroups,
            })}
          </p>
        ) : (
          <p className="text-muted-foreground">
            {channelData.totalPapers} papers, {channelData.years.length} years. Pick a subject.
          </p>
        )}
        {guide && (
          <Link href={guide} className="inline-block font-semibold text-link underline">
            Half-yearly paper codes for Class {grade}
          </Link>
        )}
      </header>

      <RbseCardGrid items={subjectCards(channelData.subjects)} icon="subject" />

      <section aria-labelledby="channel-faq" className="max-w-4xl space-y-3 border-t-2 border-border pt-8">
        <h2 id="channel-faq" className="text-xl sm:text-2xl font-display uppercase tracking-wide">
          Questions
        </h2>
        <FaqAccordion faqs={faqs} />
      </section>

      <JsonLdScript
        data={[
          collectionPageLd(channelData.meta.title, path, description),
          faqLd(faqs),
        ]}
      />
    </div>
  );
}
