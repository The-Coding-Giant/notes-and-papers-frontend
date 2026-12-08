import { routes } from "@/lib/routes";

const classGuides: Record<string, string> = {
  "9": "rbse-class-9-half-yearly-papers-2025-26",
  "10": "rbse-class-10-half-yearly-papers-2025-26",
  "11": "rbse-class-11-half-yearly-papers-2025-26",
  "12": "rbse-class-12-half-yearly-papers-2025-26",
};

export function rbseClassGuide(grade: string) {
  const slug = classGuides[grade];
  return slug ? routes.guide(slug) : undefined;
}

export const rbseCodeGuide = routes.guide("rbse-half-yearly-paper-codes");

export function rbseSubjectGuide(grade: string, subject: string) {
  if (grade === "9" && /^sanskrit(?:am)?$/i.test(subject)) return routes.guide("rbse-class-9-sanskrit-half-yearly-paper");
  if (["9", "10"].includes(grade) && /^math(?:s|ematics)$/i.test(subject)) return routes.guide("rbse-class-9-10-maths-half-yearly-papers");
  if (["11", "12"].includes(grade) && /^physics$/i.test(subject)) return routes.guide("rbse-class-11-12-physics-half-yearly-papers");
  return undefined;
}
