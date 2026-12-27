import exams from "./exams.json";
import universities from "./universities.json";

export type HubIntroContent = {
  intro: string;
  points: string[];
  faqs: { q: string; a: string }[];
};

const STORE = { ...(exams as Record<string, HubIntroContent>), ...(universities as Record<string, HubIntroContent>) };

/** The written introduction of an exam, course, semester or subject page, keyed by its path. Undefined when none was written. */
export function getHubIntro(path: string): HubIntroContent | undefined {
  return STORE[path];
}
