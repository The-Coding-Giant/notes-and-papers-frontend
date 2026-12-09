import { routes } from "@/lib/routes";
import type { Guide, GuideContent, GuideLink } from "./types";
import { guide as pastPapers } from "./use-previous-year-papers";
import { guide as rbseHalfYearly } from "./rbse-half-yearly-preparation";
import { guide as rbseClassTen } from "./rbse-class-10-board-exam";
import { guide as uniraj } from "./uniraj-ba-bsc-bcom-preparation";
import { guide as rtu } from "./rtu-btech-semester-preparation";
import { guide as bca } from "./bca-semester-preparation";
import { guide as examAnswers } from "./write-better-exam-answers";
import { guide as examTiming } from "./three-hour-exam-time-management";
import { guide as upsc } from "./upsc-prelims-previous-year-papers";
import { guide as ssc } from "./ssc-previous-year-papers";
import { guide as gate } from "./gate-previous-year-papers";
import { guide as revision } from "./last-30-days-revision-plan";

import { guide as class9Guide } from "./rbse-class-9-half-yearly-papers-2025-26";
import { guide as class10Guide } from "./rbse-class-10-half-yearly-papers-2025-26";
import { guide as class11Guide } from "./rbse-class-11-half-yearly-papers-2025-26";
import { guide as class12Guide } from "./rbse-class-12-half-yearly-papers-2025-26";
import { guide as codesGuide } from "./rbse-half-yearly-paper-codes";
import { guide as sanskritGuide } from "./rbse-class-9-sanskrit-half-yearly-paper";
import { guide as mathsGuide } from "./rbse-class-9-10-maths-half-yearly-papers";
import { guide as physicsGuide } from "./rbse-class-11-12-physics-half-yearly-papers";
import { guide as sciencePractice } from "./class-9-science-practice";
import { guide as englishPractice } from "./class-10-english-practice";
import { guide as chemistryPractice } from "./class-11-chemistry-practice";
import { guide as accountancyPractice } from "./class-12-accountancy-practice";
import { guide as coordinatePractice } from "./class-9-coordinate-geometry-practice";
import { guide as electricityPractice } from "./class-10-electricity-numericals";
import { guide as economicsPractice } from "./class-11-economics-statistics-practice";
import { guide as inheritancePractice } from "./class-12-biology-inheritance-practice";
import { guide as class9MixturesSeparation } from "./class-9-mixtures-separation";
import { guide as class9ClimateGraphs } from "./class-9-climate-graphs";
import { guide as class9EnglishCharacterEvidence } from "./class-9-english-character-evidence";
import { guide as class9AlgebraicIdentities } from "./class-9-algebraic-identities";
import { guide as class9ProbabilityPractice } from "./class-9-probability-practice";
import { guide as class10LinearEquationsPractice } from "./class-10-linear-equations-practice";
import { guide as class10ArithmeticProgressions } from "./class-10-arithmetic-progressions";
import { guide as class10SimilarTrianglesPractice } from "./class-10-similar-triangles-practice";
import { guide as class10AcidsBasesSaltsPractice } from "./class-10-acids-bases-salts-practice";
import { guide as class10LightRayDiagrams } from "./class-10-light-ray-diagrams";
import { guide as class10MoneyCreditCaseQuestions } from "./class-10-money-credit-case-questions";
import { guide as class11SetsFunctionsPractice } from "./class-11-sets-functions-practice";
import { guide as class11TrigonometryPractice } from "./class-11-trigonometry-practice";
import { guide as class11DemandCurvePractice } from "./class-11-demand-curve-practice";
import { guide as class11BusinessOrganisationCases } from "./class-11-business-organisation-cases";
import { guide as class11GeographyRiversLandforms } from "./class-11-geography-rivers-landforms";
import { guide as class12MatrixEquations } from "./class-12-matrix-equations";
import { guide as class12DerivativeApplications } from "./class-12-derivative-applications";
import { guide as class12NationalIncomePractice } from "./class-12-national-income-practice";
import { guide as class12ManagementCaseAnswers } from "./class-12-management-case-answers";
import { guide as class12EnglishComparativeAnswers } from "./class-12-english-comparative-answers";
import { guide as class12AccountingRatios } from "./class-12-accounting-ratios";

export const GUIDE_AUTHOR = "Notes & Papers Editorial Team";
export const GUIDES_TITLE = "Study Guides";
export const GUIDES_DESCRIPTION =
  "Study plans and previous year paper practice for RBSE, UNIRAJ, RTU, UPSC, SSC, GATE and other exams.";

const firstEdition = "2026-12-07";

const entries = [
  {
    ...pastPapers,
    relatedSlugs: [examAnswers.slug, examTiming.slug],
    papers: [
      { label: "RBSE Class 10 papers", href: "/rajasthanboard/class-10" },
      { label: "UNIRAJ BA question papers", href: "/universities/rajasthan-university/ba" },
      {
        label: "RTU B.Tech CS-related papers",
        href: "/universities/rajasthan-technical-university/btech-cs",
      },
      { label: "SSC question papers", href: "/exams/ssc" },
    ],
  },
  {
    ...rbseHalfYearly,
    relatedSlugs: [rbseClassTen.slug, revision.slug],
    papers: [
      {
        label: "RBSE Class 9 Science half-yearly paper",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-half-yearly-science-905-301126-2027",
      },
      {
        label: "RBSE Class 10 English half-yearly paper",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-half-yearly-english-1002-251126-2027",
      },
      {
        label: "RBSE Class 11 Biology half-yearly paper",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-half-yearly-biology-1127-301126-2027",
      },
      {
        label: "RBSE Class 12 Biology half-yearly paper",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-half-yearly-biology-1228-301126-2027",
      },
    ],
  },
  {
    ...rbseClassTen,
    relatedSlugs: [rbseHalfYearly.slug, revision.slug],
    papers: [
      {
        label: "RBSE Class 10 Mathematics final paper (2026)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-mathematics-s-09-2026",
      },
      {
        label: "RBSE Class 10 Science final paper (2026)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-science-s-07-2026",
      },
      {
        label: "RBSE Class 10 English final paper (2026)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-english-s-02-2026",
      },
      {
        label: "RBSE Class 10 Mathematics model paper (2027)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-model-paper-mathematics-09-2027",
      },
    ],
  },
  {
    ...uniraj,
    relatedSlugs: [bca.slug, examAnswers.slug],
    papers: [
      { label: "UNIRAJ question paper collection", href: "/universities/rajasthan-university" },
      { label: "UNIRAJ BA question papers", href: "/universities/rajasthan-university/ba" },
      { label: "UNIRAJ BSc question papers", href: "/universities/rajasthan-university/bsc" },
      { label: "UNIRAJ BCom question papers", href: "/universities/rajasthan-university/bcom" },
    ],
  },
  {
    ...rtu,
    relatedSlugs: [bca.slug, gate.slug],
    papers: [
      {
        label: "RTU Kota question paper collection",
        href: "/universities/rajasthan-technical-university",
      },
      {
        label: "RTU B.Tech CS-related papers",
        href: "/universities/rajasthan-technical-university/btech-cs",
      },
      {
        label: "RTU B.Tech Mechanical Engineering papers",
        href: "/universities/rajasthan-technical-university/btech-me",
      },
      {
        label: "RTU B.Tech Civil Engineering papers",
        href: "/universities/rajasthan-technical-university/btech-ce",
      },
    ],
  },
  {
    ...bca,
    relatedSlugs: [uniraj.slug, rtu.slug],
    papers: [
      { label: "UNIRAJ BCA question papers", href: "/universities/rajasthan-university/bca" },
      {
        label: "UNIRAJ BCA Semester 1 papers",
        href: "/universities/rajasthan-university/bca/semester-1",
      },
      {
        label: "UNIRAJ BCA Semester 2 papers",
        href: "/universities/rajasthan-university/bca/semester-2",
      },
      {
        label: "UNIRAJ BCA Semester 3 papers",
        href: "/universities/rajasthan-university/bca/semester-3",
      },
    ],
  },
  {
    ...examAnswers,
    relatedSlugs: [pastPapers.slug, examTiming.slug],
    papers: [
      {
        label: "RBSE Class 10 English final paper (2026)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-english-s-02-2026",
      },
      {
        label: "RBSE Class 10 Science final paper (2026)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-science-s-07-2026",
      },
      { label: "UNIRAJ BA question papers", href: "/universities/rajasthan-university/ba" },
      { label: "UNIRAJ BCom question papers", href: "/universities/rajasthan-university/bcom" },
    ],
  },
  {
    ...examTiming,
    relatedSlugs: [examAnswers.slug, revision.slug],
    papers: [
      {
        label: "RBSE Class 10 Mathematics final paper (2026)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-mathematics-s-09-2026",
      },
      {
        label: "RBSE Class 10 English final paper (2026)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-english-s-02-2026",
      },
      { label: "UNIRAJ BCom question papers", href: "/universities/rajasthan-university/bcom" },
      {
        label: "RTU B.Tech CS-related papers",
        href: "/universities/rajasthan-technical-university/btech-cs",
      },
    ],
  },
  {
    ...upsc,
    relatedSlugs: [pastPapers.slug, revision.slug],
    papers: [
      { label: "UPSC question paper collection", href: "/exams/upsc" },
      {
        label: "UPSC Prelims GS Paper I (2024)",
        href: "/exams/upsc/csp-general-studies-paper-1-2024",
      },
      {
        label: "UPSC Prelims GS Paper II (2024)",
        href: "/exams/upsc/csp-general-studies-paper-2-2024",
      },
      {
        label: "UPSC Prelims GS Paper I (2023)",
        href: "/exams/upsc/csp-general-studies-paper-1-2023",
      },
    ],
  },
  {
    ...ssc,
    relatedSlugs: [pastPapers.slug, examTiming.slug],
    papers: [
      { label: "SSC question paper collection", href: "/exams/ssc" },
      {
        label: "SSC CGL Tier 1 paper (9 September 2024)",
        href: "/exams/ssc/cgl-tier-1-0400-09-sep-2024",
      },
      {
        label: "SSC CGL Tier 1 paper (10 September 2024)",
        href: "/exams/ssc/cgl-tier-1-0400-10-sep-2024",
      },
      {
        label: "SSC CHSL Tier 1 Hindi-medium paper (1 July 2024)",
        href: "/exams/ssc/hm-chsl-tier-1-0230-01-jul-2024",
      },
    ],
  },
  {
    ...gate,
    relatedSlugs: [rtu.slug, revision.slug],
    papers: [
      { label: "GATE question paper collection", href: "/exams/gate" },
      { label: "GATE CS question paper (2024)", href: "/exams/gate/gate-2024-cs-question-paper" },
      { label: "GATE CS question paper (2023)", href: "/exams/gate/gate-2023-cs-question-paper" },
      {
        label: "GATE Civil Engineering question paper (2024)",
        href: "/exams/gate/gate-2024-ce-question-paper",
      },
      {
        label: "GATE Mechanical Engineering question paper (2024)",
        href: "/exams/gate/gate-2024-me-question-paper",
      },
    ],
  },
  {
    ...revision,
    relatedSlugs: [pastPapers.slug, examTiming.slug],
    papers: [
      {
        label: "RBSE Class 10 Mathematics model paper (2027)",
        href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-model-paper-mathematics-09-2027",
      },
      { label: "UNIRAJ BCA question papers", href: "/universities/rajasthan-university/bca" },
      {
        label: "RTU Kota question paper collection",
        href: "/universities/rajasthan-technical-university",
      },
      { label: "SSC question papers", href: "/exams/ssc" },
    ],
  },
] satisfies readonly (GuideContent & Pick<Guide, "papers" | "relatedSlugs">)[];

export const guides: readonly Guide[] = [
  class9MixturesSeparation,
  class9ClimateGraphs,
  class9EnglishCharacterEvidence,
  class9AlgebraicIdentities,
  class9ProbabilityPractice,
  class10LinearEquationsPractice,
  class10ArithmeticProgressions,
  class10SimilarTrianglesPractice,
  class10AcidsBasesSaltsPractice,
  class10LightRayDiagrams,
  class10MoneyCreditCaseQuestions,
  class11SetsFunctionsPractice,
  class11TrigonometryPractice,
  class11DemandCurvePractice,
  class11BusinessOrganisationCases,
  class11GeographyRiversLandforms,
  class12MatrixEquations,
  class12DerivativeApplications,
  class12NationalIncomePractice,
  class12ManagementCaseAnswers,
  class12EnglishComparativeAnswers,
  class12AccountingRatios,
  coordinatePractice,
  electricityPractice,
  economicsPractice,
  inheritancePractice,
  sciencePractice,
  englishPractice,
  chemistryPractice,
  accountancyPractice,
  class9Guide,
  class10Guide,
  class11Guide,
  class12Guide,
  codesGuide,
  sanskritGuide,
  mathsGuide,
  physicsGuide,
  ...entries.map((guide) => ({
    ...guide,
    datePublished: firstEdition,
    dateModified: firstEdition,
  })),
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function relatedGuides(guide: Guide): GuideLink[] {
  return guide.relatedSlugs.flatMap((slug) => {
    const related = getGuide(slug);
    return related ? [{ label: related.title, href: routes.guide(related.slug) }] : [];
  });
}

export function readingMinutes(guide: Guide) {
  const words =
    [
      guide.introduction,
      ...guide.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        ...(section.subsections ?? []).flatMap(({ heading, paragraphs }) => [
          heading,
          ...paragraphs,
        ]),
      ]),
    ]
      .join(" ")
      .match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 200));
}
