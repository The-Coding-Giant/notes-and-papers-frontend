import type { CourseDetail, SubjectDetail, TermDetail } from "@/lib/api/types";
import { termLabel, yearRange } from "@/lib/routes";
import { plural } from "@/lib/utils";

const formatList = new Intl.ListFormat("en-IN", { style: "long", type: "conjunction" });
const number = new Intl.NumberFormat("en-IN");

export function subjectIntro(data: SubjectDetail) {
  const { subject, course, term, university, papers } = data;
  const newest = [...papers].sort((a, b) =>
    (b.year ?? 0) - (a.year ?? 0) || (b.updated_at ?? "").localeCompare(a.updated_at ?? "") ||
    a.slug.localeCompare(b.slug),
  )[0];
  const counts = new Map<string, number>();
  for (const paper of papers) {
    const session = paper.session?.trim();
    if (session) counts.set(session, (counts.get(session) ?? 0) + 1);
  }
  const sessions = [...counts].sort(([a, n], [b, m]) => m - n || a.localeCompare(b));
  const label = termLabel(term.kind, term.number);
  const range = yearRange(subject.year_min, subject.year_max);
  const where = [course.name, label].filter(Boolean).join(" ");
  const name = subject.name;
  const n = papers.length;
  const count = plural(n, "paper");
  const code = subject.paper_code ? ` The catalog records the subject code as ${subject.paper_code}.` : "";

  let opening: string;
  if (n === 0) {
    opening = `The ${university.name} catalog has a place for ${name} in ${where}. Papers will appear here when they are published. Check the parent term for other subjects that already have papers. If you ask for a missing ${name} paper, include the university, term and any code you can verify on your timetable or your paper. That helps identify the correct course when a similar subject is taught in several programmes.`;
  } else if (n === 1) {
    opening = `There is one ${name} paper in the ${where} archive at ${university.name}${range ? `, dated ${range}` : ""}. Open the ${range ? `${range} `: ""}${name} PDF to check the printed term and instructions. Before practising the whole ${name} paper, compare its topics with the work covered in your own term. Save the title and any printed code when you use a ${where} question, so you can retrieve that ${name} PDF when checking an answer.`;
  } else if (subject.year_min && subject.year_min !== subject.year_max) {
    opening = `${university.name} has ${count} for ${name} in ${where}, spanning ${range}. Begin with a dated ${name} paper and note which questions fit your current chapters. Use a paper from another year to try the same skill in a different question after you have checked your first answers. Read the title of each ${where} version and its instructions before comparing marks or attempting a full ${name} paper under timed conditions.`;
  } else if (sessions.length > 1) {
    opening = `The ${where} collection for ${name} at ${university.name} contains ${count} from different sessions${range ? `, listed under ${range}` : ""}. When two entries share their year, use the session to choose the ${name} paper you need. Check the exam and choices on the ${name} cover before printing. Record the session and ${where} with your answer so you can return to those questions later.`;
  } else {
    opening = `Browse ${count} for ${name}, part of ${where} at ${university.name}${range ? ` for ${range}` : ""}. Use the list to pick a ${name} question that you can attempt from your current syllabus before reviewing a whole PDF. Compare each ${name} prompt with your answer and record the step you missed. Check the cover of a second ${where} paper before applying the instructions from your first attempt.`;
  }
  const sessionNote = sessions.length
    ? ` Listed ${sessions.length === 1 ? "session" : "sessions"}: ${formatList.format(sessions.map(([name]) => name))}.`
    : n ? " Check the cover when the listing has no session label." : "";
  const datedNote = n > 1 && newest?.year
    ? ` The most recent dated ${name} paper in this list is from ${newest.year}.`
    : "";
  return { text: opening + code + sessionNote + datedNote, newest };
}

export function courseIntro(course: CourseDetail) {
  const level = ({ UG: "undergraduate", PG: "postgraduate", DIPLOMA: "diploma", OTHER: null } as const)[course.level ?? "OTHER"];
  const range = yearRange(course.year_min, course.year_max);
  const units = course.scheme === "semester" ? "semester" : course.scheme === "annual" ? "part" : "term";
  return [
    course.description?.trim(),
    `The archive for ${course.name}, ${course.university_name}${level ? ` (${level})` : ""}, groups ${plural(course.paper_count, "paper")} across ${plural(course.terms.length, units)}${range ? `, with papers filed under ${range}` : ""}. Each term below shows how many papers are available in that part of the collection.`,
    `Start with the term on your ${course.name} timetable. Its subject pages let you compare the dates and titles of individual papers. When you are choosing between versions, check the year and your examination scheme before using a paper for a full mock or sending it to a classmate.`,
  ].filter(Boolean).join(" ");
}

export function termIntro(data: TermDetail) {
  const label = termLabel(data.term.kind, data.term.number);
  const range = yearRange(data.year_min, data.year_max);
  const first = data.subjects.slice(0, 4).map(({ name, paper_count }) => `${name} (${plural(paper_count, "paper")})`);
  return `${data.course.name} ${label} at ${data.university.name} has ${plural(data.paper_count, "paper")} across ${plural(data.subjects.length, "subject")}${range ? `, with dated papers from ${range}` : ""}. ${first.length ? `The subject list includes ${formatList.format(first)}. ` : ""}The cards show the current archive count for each subject, including subjects which have fewer years of material. Open the subject that matches your timetable, then check the year and printed code before downloading a paper. Compare dates within that subject so you can tell which papers belong to the term you plan to revise.`;
}

export function rbseIntro({
  label, papers, subjects, range, groups,
}: {
  label: string;
  papers: number;
  subjects?: number;
  range?: string;
  groups: readonly { label: string; count: number }[];
}) {
  const available = new Map<string, number>();
  for (const group of groups) {
    if (group.count) available.set(group.label, (available.get(group.label) ?? 0) + group.count);
  }
  const breakdown = [...available].map(([name, count]) => `${name.toLowerCase()} (${number.format(count)})`);
  return `The ${label} archive lists ${number.format(papers)} papers${subjects ? ` grouped under ${plural(subjects, "subject")}` : ""}${range ? `, with dated entries from ${range}` : ""}. ${breakdown.length ? `The directory includes ${formatList.format(breakdown)}. ` : ""}Choose the class and subject from your timetable before comparing paper dates. Use the paper type to distinguish a half-yearly assessment from a final or model paper when both appear for the same subject. Open the paper page for the original instructions. The code guide explains how to check the number printed on a paper against the subject and school session in the archive.`;
}

export function boardsIntro(boards: number, papers: number, rbsePapers?: number) {
  return `The directory brings together ${number.format(papers)} papers across ${plural(boards, "school board")}. ${rbsePapers ? `The Rajasthan Board collection accounts for ${number.format(rbsePapers)} of those papers. Its class directories let you browse subject groups and compare labels for half-yearly, pre-board, model and final papers where available. ` : ""}Begin with the board named on your timetable and open the class or exam listing that fits your course. Before you download, read the type and the year of the paper. For Rajasthan Board half-yearly practice, you can also match the printed code with a verified paper in the guide.`;
}

export function notesSubjectIntro(title: string, chapters: readonly { book: string; title: string }[]) {
  const books = [...new Set(chapters.map(({ book }) => book).filter(Boolean))];
  const sample = formatList.format(chapters.slice(0, 3).map(({ title }) => title));
  return `${title} brings together ${plural(chapters.length, "chapter note")}${books.length ? ` from ${formatList.format(books)}` : ""}. ${sample ? `The available topics include ${sample}. ` : ""}Find the chapter title used in your class before opening its notes. Each chapter has its own reading page and a PDF. Use the book headings to find the right group. After reading a chapter, go back to the list to find the next topic you need.`;
}
