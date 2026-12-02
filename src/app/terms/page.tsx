import Link from "@/components/shared/link";
import { ProsePage } from "@/components/shared/prose-page";
import { CONTACT_EMAIL } from "@/lib/env";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Use | Notes & Papers",
  description:
    "Terms and conditions for using Notes & Papers, including educational fair use, user uploads, and copyright takedown procedures.",
  path: "/terms",
});

export default function TermsPage() {
  const email = CONTACT_EMAIL || "thecodinggiant@gmail.com";
  return (
    <ProsePage title="Terms of Use" path="/terms" intro="Last updated: December 2026.">
      <p>
        By accessing or using Notes &amp; Papers (notesandpapers.in), you agree to follow these Terms of Use. If you
        do not agree with any part of these terms, please do not use the website.
      </p>

      <h2>1. Educational Purpose &amp; Ownership</h2>
      <p>
        Notes &amp; Papers is an independent student resource and is not affiliated with, endorsed by, or officially
        connected to any university, school board, or examination authority. All previous year question papers belong
        to their respective institutions and are indexed solely for personal study and exam preparation. Commercial
        resale or bulk redistribution of files from this site is prohibited.
      </p>

      <h2>2. Fair Usage &amp; Accounts</h2>
      <ul>
        <li>Reading paper pages and previews is free for everyone.</li>
        <li>
          Downloading PDFs may require a free account and is subject to hourly fair-usage limits to keep the service
          fast and available for all students.
        </li>
        <li>Automated scraping, bulk harvesting, or bypassing rate/download limits is not permitted.</li>
      </ul>

      <h2>3. User Uploads</h2>
      <p>
        By uploading study material or question papers, you confirm that you have the right to share them for
        educational use. All uploads undergo moderation and may be edited, rejected, or removed at our discretion.
      </p>

      <h2>4. Copyright &amp; Content Removal</h2>
      <p>
        We respect the rights of copyright holders and educational institutions. If you own material published on this
        site and wish to have it removed, please submit a request through our{" "}
        <Link href="/takedown">Takedown Request page</Link> or email{" "}
        <a href={`mailto:${email}`}>{email}</a>. Verified requests are acted upon promptly.
      </p>

      <h2>5. Disclaimer</h2>
      <p>
        All question papers, metadata, and previews are provided &quot;as is&quot; without warranties of any kind.
        While we clean and verify files carefully, students should always confirm official exam syllabi and schedules
        with their respective universities or boards.
      </p>
    </ProsePage>
  );
}
