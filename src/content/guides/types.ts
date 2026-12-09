export interface GuideLink {
  href: `/${string}`;
  label: string;
}

interface GuideParagraphs {
  heading: string;
  paragraphs: readonly string[];
}

interface GuideSection extends GuideParagraphs {
  id: string;
  subsections?: readonly GuideParagraphs[];
}

export interface GuidePaperCode extends GuideLink {
  code: string;
  subject: string;
  session: string;
  grade: number;
}

export interface GuideContent {
  slug: string;
  title: string;
  summary: string;
  introduction: string;
  sections: readonly GuideSection[];
  seoTitle?: string;
  codeRows?: readonly GuidePaperCode[];
  faqs?: readonly { q: string; a: string }[];
}

export interface Guide extends GuideContent {
  datePublished: string;
  dateModified: string;
  papers: readonly GuideLink[];
  notes?: readonly GuideLink[];
  relatedSlugs: readonly string[];
}
