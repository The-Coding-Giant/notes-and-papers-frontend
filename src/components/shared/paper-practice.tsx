import Link from "@/components/shared/link";
import { PaperReviewLog } from "@/components/shared/paper-review-log";
import { PaperTimePlanner } from "@/components/shared/paper-time-planner";
import { schoolChapters } from "@/content/school-notes";
import type { PaperDetail } from "@/lib/api/types";
import { companionPaper, subjectExercise, variant, type Exercise } from "@/lib/paper-practice";
import { paperHref, routes } from "@/lib/routes";
import { boardPaperInfo } from "@/lib/seo";

// Use a real class and subject match. A random question from the same board
// could otherwise pair a primary-school question with a senior-school lesson.
function chapterExercise(p: PaperDetail): Exercise | undefined {
  const board = boardPaperInfo(p);
  if (!board) return;
  const subject = board.subject.toLowerCase().replace(/\b(?:compulsory|general)\b/g, "").trim()
    .replace(/\s+/g, "-").replace(/^maths?$/, "mathematics");
  const candidates = schoolChapters.filter((chapter) => chapter.grade === Number(board.cls) &&
    chapter.subject === subject && chapter.practice.length > 0);
  if (!candidates.length) return;
  const chapter = candidates[variant(p.slug, candidates.length)];
  const example = chapter.practice[variant(p.slug + "-question", chapter.practice.length)];
  return {
    skill: chapter.title, question: example.q, solution: example.a,
    check: chapter.description, chapter: { slug: chapter.slug, title: chapter.title },
  };
}

function StudyExercise({ item }: { item: Exercise }) {
  return (
    <div className="min-w-0 space-y-3 border-l-4 border-accent bg-muted/60 p-4 [overflow-wrap:anywhere] sm:p-6">
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
        Notes &amp; Papers practice · Separate from the exam questions
      </p>
      <div lang={/[\u0900-\u097f]/.test(item.question) ? "hi" : "en"} className="space-y-3">
        <h3 className="text-lg font-bold">{item.skill}</h3>
        <p className="whitespace-pre-line leading-relaxed">{item.question}</p>
        <details>
          <summary className="cursor-pointer py-3 font-bold text-link">
            {/[\u0900-\u097f]/.test(item.question) ? "हल देखें" : "Show worked answer"}
          </summary>
          <p className="whitespace-pre-line leading-relaxed">{item.solution}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.check}</p>
        </details>
      </div>
      {item.chapter && (
        <Link href={routes.note(item.chapter.slug)} className="inline-flex min-h-11 items-center text-sm font-bold text-link underline">
          Revise {item.chapter.title}
        </Link>
      )}
    </div>
  );
}

export function PaperPractice({ paper }: { paper: PaperDetail }) {
  if (paper.kind !== "question_paper" && paper.kind !== "mock_test") return null;
  const exercise = chapterExercise(paper) ?? subjectExercise(paper);
  const companion = companionPaper(paper);
  const board = boardPaperInfo(paper);
  const topic = board?.subject || paper.subject_name || paper.exam_name;
  const code = board?.code || paper.paper_code;
  const showTopics = paper.article?.topics.filter((t) => t.trim()).slice(0, 2) ?? [];

  return (
    <section aria-labelledby="practice-heading" className="max-w-3xl space-y-4 [overflow-wrap:anywhere]">
      <h2 id="practice-heading" className="text-xl sm:text-3xl">
        {topic ? `Practise ${topic}` : "Plan a practice attempt"}
      </h2>
      {exercise && <StudyExercise item={exercise} />}
      {companion ? (
        <div className="space-y-2 leading-relaxed">
          <h3 className="text-lg font-bold">Compare the {paper.year} and {companion.year} papers</h3>
          <p>
            {code && companion.paper_code && code !== companion.paper_code
              ? `The codes differ (${code} and ${companion.paper_code}). Check the syllabus for each year before matching topics. `
              : ""}
            Pick a question from each paper that tests the same idea. Write down the command word and marks for each.
            If one asks you to explain and the other asks you to apply, work through an example for the second answer.
          </p>
          <Link href={paperHref(companion)} className="inline-flex min-h-11 items-center font-semibold text-link underline">
            Open the {companion.year} paper{companion.paper_code ? ` · ${companion.paper_code}` : ""}
          </Link>
        </div>
      ) : showTopics.length > 0 ? (
        <p>Start with {showTopics.join(" and ")}. Write what you remember, then check each point against the question.
          Underline the part of the question that earned each point in your answer.</p>
      ) : !exercise ? (
        <div className="space-y-3 leading-relaxed">
          <p>
            {code ? `Match code ${code} with your syllabus before you start. ` : ""}
            Make three columns for the question number, marks and your first step. If two questions are alternatives,
            enter only the one you intend to answer. Add up the marks and compare the total with the instructions.
          </p>
          <p>
            For instance, if a section asks for three of five answers worth six marks each, budget time for 18 marks.
            Use the first step you wrote down to decide which three you can complete most reliably.
          </p>
        </div>
      ) : null}
      <PaperTimePlanner key={paper.slug} />
      <PaperReviewLog key={`review-${paper.slug}`} slug={paper.slug} />
    </section>
  );
}
