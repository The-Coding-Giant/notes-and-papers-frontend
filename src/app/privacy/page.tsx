import { ProsePage } from "@/components/shared/prose-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy policy | Notes & Papers",
  description: "What data Notes & Papers collects, why, and how you can control it.",
  path: "/privacy",
});

/** DRAFT: have this reviewed before launch (see .agents/known_issues.md). */
export default function PrivacyPage() {
  return (
    <ProsePage title="Privacy policy" path="/privacy" intro="Draft - last updated October 2026.">
      <h2>What we collect</h2>
      <ul>
        <li>Account details (email, display name) when you sign up.</li>
        <li>Bookmarks, download history and uploads linked to your account.</li>
        <li>Support chat messages, which are deleted automatically after 7 days without a new message.</li>
        <li>Search queries, stored to improve results and find missing content.</li>
        <li>A hashed form of your IP address for rate limiting and download counts.</li>
        <li>
          Usage statistics: which pages are viewed and which site or link a visit came from (only the site name is kept).
        </li>
        <li>
          Microsoft Clarity records how pages are used (clicks, scrolling and anonymous session replays) to help us improve the
          site. It uses cookies and sends this data to Microsoft; see Microsoft&apos;s privacy statement. What you type on the
          login page is masked, and it is not loaded on sign-up, password-reset, account, upload or admin pages.
        </li>
        <li>
          Advertising: we use Google AdSense to show ads. Google and its partners may use cookies to show ads based on your visits
          to this and other sites. You can manage this in Google&apos;s ad settings (adssettings.google.com) or opt out at
          aboutads.info.
        </li>
      </ul>
      <h2>How we use it</h2>
      <p>
        To run the service, prevent abuse and improve the catalogue. We do not sell personal data.
      </p>
      <h2>Your choices</h2>
      <p>You can ask us to delete your account and its data at any time via the contact page.</p>
    </ProsePage>
  );
}
