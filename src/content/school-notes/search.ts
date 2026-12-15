import { schoolChapters, schoolSubjectName } from "./index";

const aliases: Record<string, string> = {
  maths: "mathematics", math: "mathematics", ganit: "mathematics", गणित: "mathematics",
  विज्ञान: "science", कक्षा: "class", नोट्स: "notes", सीबीएसई: "cbse",
};
const filler = new Set(["notes", "note", "cbse", "ncert", "chapter", "class", "pdf", "the", "of", "for", "and"]);
function words(value: string) {
  const normalized = value.normalize("NFKC").toLowerCase()
    .replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - "०".charCodeAt(0)));
  return (normalized.match(/[\p{L}\p{M}\p{N}]+/gu) ?? [])
    .map((word) => aliases[word] ?? word);
}

const index = schoolChapters.map(({ slug, title, grade, subject, book }) => {
  const name = schoolSubjectName(subject);
  return {
    note: { slug, title, grade, subject: name },
    titleWords: words(title),
    metadataWords: words(`${title} ${name} ${book} ${slug}`),
  };
});

export function searchSchoolNotes(query: string) {
  const tokens = words(query);
  const grade = tokens.find((token, i) => tokens[i - 1] === "class" && /^(9|10|11|12)(?:th)?$/.test(token));
  const terms = tokens.filter((token) => !filler.has(token) && token !== grade);
  return index
    .filter(({ note, metadataWords }) => (!grade || note.grade === Number.parseInt(grade, 10)) &&
      terms.every((term) => metadataWords.some((word) => /^\d+$/.test(term) ? word === term : word.startsWith(term))))
    .map(({ note, titleWords }) => ({
      note,
      score: terms.filter((term) => titleWords.includes(term)).length,
    }))
    .sort((a, b) => b.score - a.score || a.note.grade - b.note.grade)
    .map(({ note }) => note);
}
