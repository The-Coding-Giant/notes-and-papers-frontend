import "server-only";
import class9 from "./class-9.json";
import class10 from "./class-10.json";
import class11 from "./class-11.json";
import class12 from "./class-12.json";
import { routes } from "@/lib/routes";
import { clip, searchTitle } from "@/lib/seo";

const subjectNames: Record<string, string> = {
  accountancy: "Accountancy",
  biology: "Biology",
  "business-studies": "Business Studies",
  chemistry: "Chemistry",
  economics: "Economics",
  english: "English",
  geography: "Geography",
  hindi: "Hindi",
  history: "History",
  mathematics: "Mathematics",
  physics: "Physics",
  "political-science": "Political Science",
  science: "Science",
  "social-science": "Social Science",
  sociology: "Sociology",
};

interface ChapterContent {
  slug: string;
  subject: string;
  book: string;
  title: string;
  description: string;
  language: string;
  datePublished: string;
  dateModified: string;
  sections: { id: string; heading: string; body: string }[];
  practice: { q: string; a: string }[];
}

export interface SchoolNote extends ChapterContent {
  grade: number;
}

const sources: readonly { grade: number; chapters: readonly ChapterContent[] }[] = [
  { grade: 9, chapters: class9 },
  { grade: 10, chapters: class10 },
  { grade: 11, chapters: class11 },
  { grade: 12, chapters: class12 },
];

export const schoolClasses = sources.map(({ grade, chapters }) => ({
  grade,
  slug: `class-${grade}`,
  title: `Class ${grade} Notes`,
  chapters: chapters.map((chapter): SchoolNote => ({ ...chapter, grade })),
  subjects: [...new Set(chapters.map((chapter) => chapter.subject))]
    .map((slug) => ({
      slug,
      name: subjectNames[slug] ?? slug,
      count: chapters.filter((chapter) => chapter.subject === slug).length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name)),
}));

export const schoolChapters = schoolClasses.flatMap(({ chapters }) => chapters);

const chapterBySlug = new Map(schoolChapters.map((chapter) => [chapter.slug, chapter]));

export function getSchoolNote(slug: string) {
  return chapterBySlug.get(slug);
}

export function getSchoolClass(slug: string) {
  return schoolClasses.find((schoolClass) => schoolClass.slug === slug);
}

export function schoolSubjectName(slug: string) {
  return subjectNames[slug] ?? slug;
}

export function schoolChapterTitle(chapter: SchoolNote) {
  const topic =
    /^(?:introduction|overview)$/i.test(chapter.title) && chapter.book
      ? `${chapter.title} to ${chapter.book}`
      : chapter.title;
  const context = `Class ${chapter.grade} ${schoolSubjectName(chapter.subject)} Notes`;
  const focus = topic.length + context.length + 3 > 60 && topic.includes(": ")
    ? topic.slice(topic.indexOf(": ") + 2)
    : topic;
  // Searchers look for the summary and the questions, so lead with those when the title has room.
  const rich = `Class ${chapter.grade} ${schoolSubjectName(chapter.subject)} Summary, Questions & Answers`;
  const mid = `Class ${chapter.grade} ${schoolSubjectName(chapter.subject)} Summary & Questions`;
  return searchTitle(focus, rich, mid, context, `Class ${chapter.grade} Notes`);
}

export const notesCrumbs = [{ name: "Notes", path: routes.notes }];

export function schoolClassCrumbs(grade: number) {
  return [...notesCrumbs, { name: `Class ${grade}`, path: routes.schoolNotes(grade) }];
}

export function schoolClassDescription(schoolClass: (typeof schoolClasses)[number]) {
  const subjects = schoolClass.subjects
    .slice(0, 5)
    .map(({ name }) => name)
    .join(", ");
  return `Browse ${schoolClass.chapters.length} Class ${schoolClass.grade} chapter notes by subject, including ${subjects}.`;
}

export function schoolChapterTopics(chapter: SchoolNote) {
  return chapter.sections.map(({ heading }) => heading);
}

export function schoolChapterDescription(chapter: SchoolNote) {
  // One unique, keyword-rich sentence per chapter: what it is, what is inside, and that it is free.
  const subject = schoolSubjectName(chapter.subject);
  return clip(
    `${chapter.title} Class ${chapter.grade} ${subject} notes: chapter summary, important questions and answers. Free PDF download.`,
    155,
  );
}
