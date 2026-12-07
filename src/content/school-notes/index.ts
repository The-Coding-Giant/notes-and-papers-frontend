import "server-only";
import class10 from "./class-10.json";
import { routes } from "@/lib/routes";

export const CLASS_10_NOTES = "Class 10 Notes";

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

export const notesCrumbs = [{ name: "Notes", path: routes.notes }];

export const class10Crumbs = [...notesCrumbs, { name: "Class 10", path: routes.class10Notes }];
