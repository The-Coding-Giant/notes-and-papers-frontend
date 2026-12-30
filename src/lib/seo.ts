import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/env";
import type { CourseDetail, PaperDetail, SubjectDetail, TermDetail } from "@/lib/api/types";
import { kindLabel, paperHref, termLabel, yearRange } from "@/lib/routes";

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

/** Clip to a hard character budget without cutting mid-word where possible. */
export function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

interface MetaInput {
  title: string;
  description: string;
  path: string;
  /** Thin or private pages. */
  noindex?: boolean;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path,
  noindex,
  image,
  keywords,
  type = "website",
}: MetaInput): Metadata {
  // Follow the project's 60/155 character budgets; retain page-specific words before the brand.
  const full =
    title.includes(SITE_NAME) || title.length + SITE_NAME.length + 3 > 60
      ? title
      : `${title} | ${SITE_NAME}`;
  const t = clip(full, 60);
  const d = clip(description, 155);
  const url = absoluteUrl(path);
  return {
    title: { absolute: t },
    description: d,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title: t,
      description: d,
      url,
      siteName: SITE_NAME,
      type,
      locale: "en_IN",
      images: [{ url: image ?? absoluteUrl("/og-default.png"), width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [image ?? absoluteUrl("/og-default.png")],
    },
  };
}

/* ---------- Title / description templates (docs/projectflow.md section 10) ---------- */

/** Keep the distinguishing context and shorten the topic only when necessary. */
export function searchTitle(topic: string, ...contexts: string[]) {
  const clean = topic.replace(/\s+/g, " ").trim();
  const choices = contexts.map((context) => [clean, context].filter(Boolean).join(" | "));
  const fitting = choices.find((title) => title.length <= 60);
  if (fitting) return fitting;
  const context = contexts.at(-1);
  if (!context || context.length > 42) return clip(choices[0] ?? clean, 60);
  const budget = 57 - context.length;
  const tail = clean.split(" ").at(-1) ?? "";
  const compact = tail && tail.length <= budget - 7
    ? `${clip(clean, budget - tail.length - 1)} ${tail}`
    : clip(clean, budget);
  return `${compact} | ${context}`;
}

/** The short, recognisable university name used in search titles. */
function universityTag(name: string) {
  return /rajasthan\s+university/i.test(name)
    ? "UNIRAJ"
    : /rajasthan\s+technical/i.test(name)
      ? "RTU Kota"
      : name;
}

const shortCourse = (name: string) => name.replace(/\s+\([^()]+\)$/, "");

export function courseMeta(c: CourseDetail) {
  const range = yearRange(c.year_min, c.year_max);
  const uni = universityTag(c.university_name);
  const visibleUniversity = uni === "UNIRAJ" ? "UNIRAJ (Rajasthan University)" : uni;
  const terms = c.terms.length;
  return {
    title: searchTitle(`${uni} ${c.name}`, "Previous Year Question Papers", "Question Papers PDF"),
    description: clip(
      `${c.name} previous year question papers PDF from ${c.university_name}${range ? ` (${range})` : ""}: ` +
        `${c.paper_count} papers across ${terms} ${terms === 1 ? "term" : "terms"}` +
        (c.terms.length ? ` - ${c.terms.slice(0, 8).map((x) => termLabel(x.kind, x.number)).join(", ")}.` : ".") +
        " Free download.",
      160,
    ),
    h1: `${c.name} Previous Year Papers - ${visibleUniversity}`,
  };
}

export function termMeta(t: TermDetail) {
  const label = termLabel(t.term.kind, t.term.number);
  const range = yearRange(t.year_min, t.year_max);
  const uni = universityTag(t.university.name);
  return {
    title: searchTitle(`${shortCourse(t.course.name)} ${label}`, `Question Papers | ${uni}`, `PYQs | ${uni}`),
    description: clip(
      `${t.course.name} ${label} previous year question papers PDF` +
        (t.subjects.length
          ? ` - ${t.subjects.slice(0, 4).map((s) => s.name + (s.paper_code ? ` (${s.paper_code})` : "")).join(", ")}${t.subjects.length > 4 ? " and more" : ""}.`
          : ".") +
        ` ${t.paper_count} papers${range ? `, ${range}` : ""}. Free download.`,
      160,
    ),
    h1: `${t.course.name} ${label} Question Papers`,
    label,
  };
}

export function subjectMeta(s: SubjectDetail) {
  const label = termLabel(s.term.kind, s.term.number);
  const range = yearRange(s.subject.year_min, s.subject.year_max);
  const years = new Set(s.papers.map((p) => p.year).filter(Boolean)).size;
  const uni = universityTag(s.university.name);
  const shortLabel = label.replace(/^Semester /, "Sem ");
  return {
    title: searchTitle(s.subject.name,
      `${shortCourse(s.course.name)} ${shortLabel} PYQs | ${uni}`,
      `${shortCourse(s.course.name)} ${shortLabel} | ${uni}`),
    description: `${s.papers.length} ${s.subject.name} ${s.papers.length === 1 ? "question paper" : "question papers"} for ${s.course.name} ${label} at ${s.university.name}${range ? ` (${range})` : ""}.${s.subject.paper_code ? ` Code ${s.subject.paper_code}.` : ""}`,
    h1: `${s.subject.name} Question Papers`,
    label,
    years,
  };
}

/** What the title of an RBSE (Rajasthan Board) paper says, in plain parts: "Half Yearly Science 905 211125 - RBSE Class 9 Half Yearly, 2026".
 * Returns null for any other title, which then keeps the generic wording. The session is the school year that ends in `year`;
 * the paper code and the date (ddmmyy) are the numbers in the title. Nothing is invented: a part that is missing stays out. */
export interface BoardPaperInfo {
  cls: string;
  subject: string;
  type: string;
  session: string | null;
  code: string | null;
  examDate: string | null;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function trailingBoardDate(value: string) {
  const match = /\s\(?(\d{2})(\d{2})(\d{2})\)?$/.exec(value);
  if (!match) return null;
  const [, day, month, year] = match;
  const date = new Date(Date.UTC(2000 + Number(year), Number(month) - 1, Number(day)));
  if (date.getUTCDate() !== Number(day) || date.getUTCMonth() !== Number(month) - 1) return null;
  return { text: `${Number(day)} ${MONTHS[Number(month) - 1]} 20${year}`, start: match.index };
}

export function boardPaperInfo(p: Pick<PaperDetail, "title" | "year" | "exam_slug" | "paper_code" | "session">): BoardPaperInfo | null {
  if (p.exam_slug !== "uni-rajasthanboard") return null;
  const m = /^(.+?)\s+-\s+RBSE\s+Class\s+(\d{1,2})\s+([^,]+?)(?:,\s*(\d{4}))?\s*$/i.exec(p.title.trim());
  if (!m) return null;
  let left = m[1].replace(/\s+/g, " ").trim();
  const type = m[3].replace(/\s+/g, " ").trim();
  let date: string | null = null;
  let code: string | null = p.paper_code?.trim() || null;
  const datedSuffix = trailingBoardDate(left);
  if (datedSuffix) {
    date = datedSuffix.text;
    left = left.slice(0, datedSuffix.start).trim();
  }
  const c = /\s\(?(\d{3,4})\)?$/.exec(left);
  if (c) {
    code = code && code !== c[1] ? null : c[1];
    left = left.slice(0, c.index).trim();
    const dateBeforeCode = date ? null : trailingBoardDate(left);
    if (dateBeforeCode) {
      date = dateBeforeCode.text;
      left = left.slice(0, dateBeforeCode.start).trim();
    }
  }
  let subject = left.replace(/^(half[- ]?yearly|pre[- ]?board|model paper|annual|quarterly)\s+/i, "").trim();
  if (/^\d{3,4}$/.test(subject) && /half[- ]?yearly/i.test(type)) {
    code = code && code !== subject ? null : subject;
    subject = "";
  }
  if (!subject && !code) return null;
  const year = p.year ?? (m[4] ? Number(m[4]) : null);
  const explicitSession = p.session?.match(/^(\d{4})[-\u2013](?:\d{2})?(\d{2})$/);
  const session = explicitSession ? `${explicitSession[1]}-${explicitSession[2]}` : year ? `${year - 1}-${String(year).slice(2)}` : null;
  return { cls: m[2], subject, type, session, code, examDate: date };
}

export function paperMeta(p: PaperDetail) {
  const board = boardPaperInfo(p);
  if (board) {
    const kind = /pre[- ]?board/i.test(board.type) ? "Pre-Board" : /half/i.test(board.type) ? "Half Yearly" : board.type;
    const subject = board.subject.replace(/\bSanskritam\b/i, "Sanskrit");
    const prefix = `RBSE Class ${board.cls}`;
    const when = board.session ? ` ${board.session}` : "";
    const core = [prefix, subject, kind].filter(Boolean).join(" ");
    const pdf = p.file_available ? " PDF" : "";
    const suffixes = [...new Set([
      ` ${kind} Question Paper${when}${pdf}`,
      ` ${kind} Question Paper${when}`,
      ` ${kind} Paper${when}${pdf}`,
      ` ${kind} Paper${when}`,
    ])];
    const shortSubject = subject
      .replace(/\bMathematics\b/i, "Maths")
      .replace(/\bConcept of Information Technology\b/i, "Information Technology")
      .replace(/\bHealth and Physical Education\b/i, "Physical Education");
    const titles = [...new Set([subject, shortSubject])].flatMap((name) =>
      suffixes.map((suffix) => [prefix, name].filter(Boolean).join(" ") + suffix),
    );
    const shortSuffix = suffixes[suffixes.length - 1];
    const limit = 60 - prefix.length - shortSuffix.length - 1;
    return {
      title: titles.find((title) => title.length <= 60) ??
        (limit > 0 && shortSubject ? `${prefix} ${clip(shortSubject, limit)}${shortSuffix}` : clip(prefix + shortSuffix, 60)),
      description: clip(
        `${p.file_available ? "View" : "Find"} the ${core} question paper${when}${pdf}` +
        `${board.code ? ` (code ${board.code})` : ""}.` +
        (board.subject !== subject ? ` Listed as ${board.subject} on the archive.` : "") +
        (p.pages ? ` ${p.pages} pages for exam practice.` : " Use the printed instructions for practice."),
        155,
      ),
      h1: `${core} Question Paper${when}`,
      label: prefix,
    };
  }
  const label = termLabel(p.term_kind, p.term_number);
  const shortLabel = label.replace(/^Semester /, "Sem ");
  const context = [p.course_name ? shortCourse(p.course_name) : "", shortLabel].filter(Boolean).join(" ");
  const university = p.university_name ? universityTag(p.university_name) : "";
  const topic = p.subject_name?.trim() || p.title;
  const year = p.year ? String(p.year) : "";
  const format = p.file_available ? "PDF" : "";
  const providedTitle = p.meta_title?.trim();
  const conciseTitle = providedTitle && providedTitle.length <= 60 && !providedTitle.endsWith("\u2026");
  const where = p.course_name ? [p.course_name, label, p.university_name].filter(Boolean).join(" ") : p.exam_name;
  const summaryTitle = p.course_name ? `${topic} question paper` : p.title;
  const identity = [...new Set([
    year && !summaryTitle.includes(year) ? year : "",
    p.session,
    p.paper_code ? `code ${p.paper_code}` : "",
  ].filter(Boolean))];
  const paperTitle = p.course_name
    ? searchTitle(topic, [context, year, "Question Paper", format, university].filter(Boolean).join(" "),
      [context, year, "Paper", university].filter(Boolean).join(" "))
    : searchTitle(p.title, [year && !p.title.includes(year) ? year : "", format].filter(Boolean).join(" "));

  const q = p.article?.questions?.[0]?.q?.replace(/\s+/g, " ").trim();
  const firstQuestion = q && q.length >= 20 ? clip(q, 70).replace(/"/g, "'") : "";

  return {
    title: conciseTitle ? providedTitle : paperTitle,
    description: clip([
      `${p.file_available ? "View" : "Find"} ${summaryTitle}${where && !summaryTitle.includes(where) ? ` for ${where}` : ""}${identity.length ? ` (${identity.join(", ")})` : ""}.`,
      firstQuestion
        ? `Includes questions like "${firstQuestion}"`
        : p.file_available ? "Preview the PDF and see download options." : "Check the listing for available paper details.",
    ].join(" "), 160),
    h1: p.course_name ? `${topic} ${year} Question Paper`.replace(/\s+/g, " ").trim() : p.title,
    label: p.course_name ? label : p.exam_name ?? "",
  };
}

/* ---------- JSON-LD builders ---------- */

export type JsonLd = Record<string, unknown>;

export function articleLd({
  title,
  summary,
  path,
  author,
  datePublished,
  dateModified,
  language = "en-IN",
}: {
  title: string;
  summary: string;
  path: string;
  author: string;
  datePublished: string;
  dateModified: string;
  language?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: summary,
    mainEntityOfPage: absoluteUrl(path),
    author: { "@type": "Organization", name: author },
    publisher: {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/favicon/android-chrome-512x512.png"),
      },
    },
    datePublished,
    dateModified,
    inLanguage: language,
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function collectionPageLd(name: string, path: string, description: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };
}

export function itemListLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function learningResourceLd(p: PaperDetail, title: string, description: string): JsonLd {
  const eduLevel = p.course_name ?? p.section ?? p.exam_name;
  const language = p.language ?? "";
  const languages = [
    ...(/\b(?:hindi|hi)\b|हिन्दी|हिंदी/i.test(language) ? ["hi"] : []),
    ...(/\b(?:english|en)\b/i.test(language) ? ["en"] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": ["LearningResource", "DigitalDocument"],
    name: title,
    ...(p.meta_keywords?.length ? { keywords: p.meta_keywords.join(", ") } : {}),
    description,
    url: absoluteUrl(paperHref(p)),
    learningResourceType: kindLabel(p.kind),
    ...(eduLevel ? { educationalLevel: eduLevel } : {}),
    educationalUse: "Previous Year Question Paper Practice / Exam Preparation",
    encodingFormat: "application/pdf",
    ...(languages.length ? { inLanguage: languages.length === 1 ? languages[0] : languages } : {}),
    isAccessibleForFree: true,
    hasDigitalDocumentPermission: {
      "@type": "DigitalDocumentPermission",
      permissionType: "https://schema.org/ReadPermission",
      grantee: { "@type": "Audience", audienceType: "public" },
    },
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
    },
    datePublished: p.published_at ?? undefined,
    dateModified: p.updated_at,
    ...(p.year ? { temporalCoverage: String(p.year) } : {}),
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/favicon/android-chrome-512x512.png"),
    },
    about: p.course_name
      ? { "@type": "CollegeOrUniversity", name: p.university_name ?? SITE_NAME }
      : { "@type": "Thing", name: p.exam_name ?? p.title },
  };
}
