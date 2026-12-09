import Link from "@/components/shared/link";
import { JsonLdScript } from "@/components/shared/json-ld";
import { ProsePage } from "@/components/shared/prose-page";
import { guides } from "@/content/guides";
import { schoolChapters } from "@/content/school-notes";
import {
  OWNER_EMAIL, OWNER_NAME, PUBLISHER_ADDRESS, PUBLISHER_LEGAL_NAME,
  publisherContactLd, publicOwnerValue,
} from "@/content/site-owner";
import { getStats } from "@/lib/api/public";
import { CONTACT_EMAIL } from "@/lib/env";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = buildMetadata({
  title: "About Notes & Papers",
  description: "Meet the publisher of Notes & Papers and learn how we organise question papers, write study material and handle corrections.",
  path: "/about",
});

const nf = new Intl.NumberFormat("en-IN");

export default async function AboutPage() {
  const stats = await getStats().catch(() => null);
  const owner = publicOwnerValue(OWNER_NAME);
  const publisher = publicOwnerValue(PUBLISHER_LEGAL_NAME);
  const address = publicOwnerValue(PUBLISHER_ADDRESS);
  const email = publicOwnerValue(OWNER_EMAIL);

  return (
    <ProsePage title="About Notes & Papers" path="/about">
      <JsonLdScript data={publisherContactLd()} />
      <p>Notes &amp; Papers is an independent student resource for finding past question papers and preparing for exams. You can begin with a class, a subject or a university course, then narrow the list until you find the paper you need. We publish chapter notes and study guides so you can revise the material and try relevant questions in the same place.</p>

      <h2>Who runs the site</h2>
      <p>The site publishes study material under the Notes &amp; Papers Editorial Team byline. We run the library independently of the universities, school boards and exam bodies whose papers appear here. For a question about the archive, a guide or the site itself, reach us through our <Link href="/contact">contact page</Link>{CONTACT_EMAIL ? <> or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></> : null}.</p>
      {owner && <p>Site owner: {owner}</p>}
      {publisher && <p>Legal publisher: {publisher}</p>}
      {address && <p>Publisher mailing address: {address}</p>}
      {email && <p>Publisher enquiries: <a href={`mailto:${email}`}>{email}</a></p>}

      <h2>What is in the library</h2>
      <p>{stats ? <>The catalog currently reports {nf.format(stats.papers_total)} papers, including {nf.format(stats.university_papers)} university papers, {nf.format(stats.board_papers)} school board papers and {nf.format(stats.exam_papers)} other exam papers. </> : null}The <Link href="/universities">university directory</Link> includes Rajasthan University and RTU Kota, organised by course and term. The <Link href="/rajasthanboard">Rajasthan Board archive</Link> groups papers by class and subject, with exam types shown where they are recorded. The <Link href="/exams">exam directory</Link> includes collections for national and other exams.</p>
      <p>Our <Link href="/notes">chapter notes</Link> currently cover {nf.format(schoolChapters.length)} chapters. The <Link href="/guides">study guides</Link> section has {nf.format(guides.length)} articles, including guides to identifying Rajasthan Board half-yearly papers, planning revision and working with previous year questions.</p>

      <h2>How we prepare a paper for the archive</h2>
      <p>We collect available question papers and organise them using details such as the exam, class or course, subject and year. Each PDF is a cleaned copy. The document is still a copy of the exam material, and rights in that material remain with its owners. Look at the original question pages for the wording, choices and instructions that apply to that particular paper.</p>
      <p>New papers are added every night. Coverage differs by course, year and subject. If you cannot find an entry in a class or course list, try <Link href="/search">search</Link> with the subject and year. For a paper that uses a code, including the printed code in your search or support message can help identify the right file.</p>

      <h2>How we write and review study material</h2>
      <p>Chapter notes explain the topics students are revising. Guides show how to choose a suitable past paper, work through it and review an answer afterwards. Where a guide identifies a specific paper or code, we use the available catalog record and link to the corresponding paper page. We use that document or its published overview when discussing the tasks it contains.</p>
      <p>Guides display a Last reviewed date so readers can see when the article was checked. If you notice a mismatch between a heading and a paper, or a correction is needed in an explanation, send the page link and the place to check. Quotations, worked values, dates and paper labels are easier to verify when you tell us the exact passage or question instead of sending only a subject name.</p>

      <p>Use the chapter titles and subject labels to check that a note belongs to the book you study. When we describe a paper, its own instructions are the reference for that sitting. The preparation suggestions in a guide are editorial advice. Your school or exam body remains the place to confirm your current exam timetable and prescribed chapters.</p>

      <h2>Funding, corrections and rights requests</h2>
      <p>The library is free to use. Advertising may be shown to support the site. Our <Link href="/privacy">privacy policy</Link> and <Link href="/terms">terms of use</Link> explain how the service works and how we handle information. For a broken PDF or an incorrect listing, use the report option on the page or contact us. Rights holders can request removal using the <Link href="/takedown">takedown page</Link>, which explains what to include so we can identify the material.</p>
    </ProsePage>
  );
}
