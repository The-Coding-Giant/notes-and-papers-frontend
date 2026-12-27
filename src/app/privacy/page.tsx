import Link from "@/components/shared/link";
import { ProsePage } from "@/components/shared/prose-page";
import { CONTACT_EMAIL } from "@/lib/env";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | Notes & Papers",
  description:
    "How Notes & Papers collects, uses, and protects your information, including cookies, analytics, and Google AdSense disclosures.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const email = CONTACT_EMAIL || "contact@notesandpapers.in";
  return (
    <ProsePage title="Privacy Policy" path="/privacy" intro="Last updated: December 2026.">
      <p>
        Notes &amp; Papers respects your privacy. This policy explains what information we collect when you browse or
        download question papers, why we collect it, and how you can manage your choices.
      </p>

      <h2>Information We Collect</h2>
      <ul>
        <li>
          <strong>Account information:</strong> When you create an account, we store your email address and display name
          to manage your login, bookmarks, uploads, and download limits.
        </li>
        <li>
          <strong>Activity &amp; downloads:</strong> Bookmarks and submitted papers are linked to your account.
          My downloads is saved in this browser and can be cleared on the <Link href="/downloads">My downloads page</Link>.
          A browser cookie counts free guest downloads before sign-in.
        </li>
        <li>
          <strong>Support chat:</strong> Support conversations and messages are stored to answer your requests and are
          deleted automatically after 7 days of inactivity.
        </li>
        <li>
          <strong>Search &amp; usage metrics:</strong> Search queries, page views, and referral site names (without
          personal profiles) to improve catalogue coverage and reliability.
        </li>
        <li>
          <strong>Security &amp; rate limiting:</strong> Your IP address is used temporarily to enforce
          fair download limits and prevent automated abuse.
        </li>
      </ul>

      <h2>Cookies, Analytics &amp; Advertising</h2>
      <ul>
        <li>
          <strong>Google AdSense:</strong> We use Google AdSense, which may display advertisements on the site. Third-party vendors,
          including Google, use cookies to serve ads based on your prior visits to this website or other websites.
          Google&apos;s use of advertising cookies enables it and its partners to serve ads based on your visit to
          Notes &amp; Papers and/or other sites on the Internet. Google may receive your IP address, cookie identifiers,
          and information about the pages you visit when its services load. Read{" "}
          <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.
        </li>
        <li>
          <strong>Managing Ad Preferences:</strong> You may opt out of personalized advertising by visiting{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
            aboutads.info
          </a>
          .
        </li>
        <li>
          <strong>Microsoft Clarity:</strong> We use Microsoft Clarity to understand how visitors use the site (clicks,
          scrolling, and anonymized session insights). Clarity uses cookies and sends usage metrics to Microsoft under
          Microsoft&apos;s Privacy Statement. Form inputs on the login page are masked, and Clarity is not loaded on
          sign-up, password-reset, account, upload, or admin pages.
        </li>
      </ul>

      <h2>How We Use &amp; Protect Data</h2>
      <p>
        We use account and activity data to operate the library, prevent abuse, respond to support messages, and improve the archive. Our advertising and analytics providers use information as described above. We do not sell or rent your personal information to third parties.
      </p>

      <h2>Your Rights &amp; Contact</h2>
      <p>
        You may request deletion of your account or ask questions about your data at any time via our{" "}
        <Link href="/contact">contact page</Link> or by emailing{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </ProsePage>
  );
}
