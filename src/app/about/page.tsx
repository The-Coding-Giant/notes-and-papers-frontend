import Link from "@/components/shared/link";
import { ProsePage } from "@/components/shared/prose-page";
import { getStats } from "@/lib/api/public";
import { INSTAGRAM_URL, TELEGRAM_URL } from "@/lib/env";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = buildMetadata({
  title: "About Notes & Papers",
  description:
    "Notes & Papers is a free library of previous year question papers for Rajasthan University, RTU, Rajasthan Board (RBSE) and national exams, grouped by course, semester, subject and year.",
  path: "/about",
});

const nf = new Intl.NumberFormat("en-IN");

export default async function AboutPage() {
  const stats = await getStats().catch(() => null);
  const total = stats ? `${nf.format(Math.floor(stats.papers_total / 100) * 100)}+` : "thousands of";

  return (
    <ProsePage
      title="About Notes & Papers"
      path="/about"
      intro="A free, searchable library of previous year question papers for university, board and competitive exam students."
    >
      <p>
        Notes &amp; Papers brings {total} previous year question papers together in one place. We
        organise them by course, semester or year, subject and exam year, so you can practise with
        exactly the paper you need instead of searching for an evening. Reading a paper page is free
        for everyone, and downloading the PDF needs only a free account.
      </p>

      <h2>What you will find</h2>
      <ul>
        <li>
          <Link href="/universities">University papers</Link>: Rajasthan University (UNIRAJ) and RTU
          Kota, by course, semester or year and subject
          {stats ? ` (${nf.format(stats.university_papers)} papers across ${stats.courses} courses)` : ""}.
        </li>
        <li>
          <Link href="/rajasthanboard">Rajasthan Board (RBSE)</Link> papers by class and subject,
          including half-yearly and pre-board papers
          {stats ? ` (${nf.format(stats.board_papers)} school board papers)` : ""}.
        </li>
        <li>
          <Link href="/exams">Competitive exams</Link> such as UPSC, SSC, banking, defence and
          teaching eligibility exams
          {stats ? ` (${nf.format(stats.exam_papers)} papers across ${stats.exams} exams and boards)` : ""}.
        </li>
      </ul>

      <h2>How it works</h2>
      <ul>
        <li>Browse by course and semester, or use <Link href="/search">search</Link> to go straight to a subject or year.</li>
        <li>Open a paper to see its details and preview, then log in with a free account to download the PDF.</li>
        <li>New papers are added every night, so the library keeps growing.</li>
      </ul>

      <h2>Where the papers come from</h2>
      <p>
        Question papers belong to their universities and boards. We collect papers that are publicly
        available, and every PDF on this site is our own cleaned copy with a cover page that points
        back to us. We are an independent student resource and are not affiliated with any university
        or board. If you are a rights holder and want a paper removed, use the{" "}
        <Link href="/takedown">takedown page</Link> and we will act on it.
      </p>

      <h2>Help us improve</h2>
      <ul>
        <li>
          Missing a paper? Tell us in the support chat on the <Link href="/contact">contact page</Link>:
          the university or board, course or class, subject and year.
        </li>
        <li>
          Have a paper that is not here? You can <Link href="/upload">upload it</Link> and it will be
          reviewed before it is published.
        </li>
        <li>Found a broken link or a wrong detail? Report it from the paper page or in the support chat.</li>
      </ul>

      <h2>Stay in touch</h2>
      <p>
        We post new papers and exam updates on{" "}
        <a href={TELEGRAM_URL} rel="noopener noreferrer">Telegram</a> and{" "}
        <a href={INSTAGRAM_URL} rel="noopener noreferrer">Instagram</a>. For anything else, see the{" "}
        <Link href="/contact">contact page</Link>. Our <Link href="/privacy">privacy policy</Link> and{" "}
        <Link href="/terms">terms</Link> explain how the site works and how we treat your data.
      </p>
    </ProsePage>
  );
}
