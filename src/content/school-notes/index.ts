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
  sections: { id: string; heading: string; html: string }[];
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
  return searchTitle(focus, context, `Class ${chapter.grade} Notes`);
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
  const topics = chapter.sections
    .flatMap(({ html }) => [...html.matchAll(/<h3>([^<]+)<\/h3>/g)].map(([, title]) => title))
    .map((title) => title.replaceAll("&amp;", "&"))
    .filter((title) => !/^\W*(?:question|answer|example|q\d+|chapter)\b/i.test(title))
    .filter((title) => title.length <= 40);
  return [...new Set(topics)].slice(0, 5);
}

export function schoolChapterDescription(chapter: SchoolNote) {
  const topics = schoolChapterTopics(chapter).slice(0, 2);
  if (topics.length === 0) return chapter.description;
  const context =
    chapter.language === "hi-IN"
      ? `कक्षा ${chapter.grade} के लिए ${chapter.title} के नोट्स। `
      : `Class ${chapter.grade} ${schoolSubjectName(chapter.subject)} notes for ${chapter.title}. `;
  return clip(context + topics.join(", ") + ".", 155);
}
