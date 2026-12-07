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

export interface GuideContent {
  slug: string;
  title: string;
  summary: string;
  introduction: string;
  sections: readonly GuideSection[];
}

export interface Guide extends GuideContent {
  datePublished: string;
  dateModified: string;
  papers: readonly GuideLink[];
  relatedSlugs: readonly string[];
}
