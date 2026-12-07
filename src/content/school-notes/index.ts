import "server-only";
import class10 from "./class-10.json";
import { routes } from "@/lib/routes";

export const CBSE_NOTES = "CBSE Notes";
export const CLASS_10_NOTES = "CBSE Class 10 Notes";

export const class10Subjects = [
  { slug: "mathematics", name: "Mathematics" },
  { slug: "science", name: "Science" },
  { slug: "social-science", name: "Social Science" },
  { slug: "english", name: "English" },
  { slug: "hindi", name: "Hindi" },
] as const;

interface Chapter {
  slug: string;
  subject: string;
  book: string;
  title: string;
  description: string;
  language: string;
  sourceUrl: string;
  datePublished: string;
  dateModified: string;
  sections: { id: string; heading: string; html: string }[];
}

export const class10Chapters: readonly Chapter[] = class10;

export function getSchoolNote(slug: string) {
  return class10Chapters.find((chapter) => chapter.slug === slug);
}

export function getClass10Subject(slug: string) {
  return class10Subjects.find((subject) => subject.slug === slug);
}

export const cbseNoteCrumbs = [
  { name: "Notes", path: routes.notes },
  { name: CBSE_NOTES, path: routes.cbseNotes },
];

export const class10Crumbs = [
  ...cbseNoteCrumbs,
  { name: "Class 10", path: routes.cbseClass10Notes },
];
