import Link from "@/components/shared/link";
import { Mail, Send } from "lucide-react";
import { JsonLdScript } from "@/components/shared/json-ld";
import { publisherContactLd, publicOwnerValue, SUPPORT_RESPONSE_TIME } from "@/content/site-owner";
import { ProsePage } from "@/components/shared/prose-page";
import { SupportChatTrigger } from "@/components/shared/support-chat";
import { CONTACT_EMAIL, INSTAGRAM_URL, TELEGRAM_URL } from "@/lib/env";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact & Support | Notes & Papers",
  description:
    "Request a missing question paper, report a broken PDF or contact the Notes & Papers editorial team.",
  path: "/contact",
});

export default function ContactPage() {
  const responseTime = publicOwnerValue(SUPPORT_RESPONSE_TIME);
  return (
    <ProsePage
      title="Contact & Support"
      path="/contact"
      intro="Contact the Notes & Papers team about a missing paper, a problem with a file or a correction to our study material."
    >
      <JsonLdScript data={publisherContactLd()} />
      {/* Support chat */}
      <div className="border-2 border-border bg-card p-5 sm:p-7 shadow-hard-lg space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-border pb-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-display font-black uppercase tracking-wide text-foreground mt-2">
              Support chat
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-lg">
              Log in to send the support team a message. Include the paper page or the course and term you were browsing so we can pick up where you left off. Return to the chat to read replies.
            </p>
          </div>

          <SupportChatTrigger
            label="Open support chat"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-border bg-primary px-5 py-3 text-sm font-black uppercase tracking-wider text-primary-foreground shadow-hard hover:shadow-hard-lg active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer shrink-0"
          />
        </div>

        {/* Quick Topic Launchers */}
        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
            Or launch a quick request:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <SupportChatTrigger
              question="I'd like to request a missing paper: "
              label="Request a Paper"
              className="inline-flex items-center justify-start gap-2 border-2 border-border bg-muted/30 hover:bg-primary/20 p-3 text-xs font-bold uppercase tracking-wide text-foreground shadow-hard-xs hover:shadow-hard transition-all cursor-pointer text-left"
            />
            <SupportChatTrigger
              question="I found a broken link or issue with a paper."
              label="Report Broken PDF"
              className="inline-flex items-center justify-start gap-2 border-2 border-border bg-muted/30 hover:bg-primary/20 p-3 text-xs font-bold uppercase tracking-wide text-foreground shadow-hard-xs hover:shadow-hard transition-all cursor-pointer text-left"
            />
            <SupportChatTrigger
              question="I want to suggest adding a new university, board, or exam."
              label="Suggest University / Exam"
              className="inline-flex items-center justify-start gap-2 border-2 border-border bg-muted/30 hover:bg-primary/20 p-3 text-xs font-bold uppercase tracking-wide text-foreground shadow-hard-xs hover:shadow-hard transition-all cursor-pointer text-left"
            />
          </div>
        </div>
      </div>

      {/* Alternative Direct Channels */}
      <div className="space-y-3 pt-3">
        <h2 className="text-xs font-black uppercase tracking-wider text-muted-foreground">
          Other ways to reach us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CONTACT_EMAIL && (
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="border-2 border-border bg-card p-3.5 shadow-hard-sm hover:shadow-hard transition-all block group"
            >
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground">
                <Mail className="size-4 text-primary" />
                <span>Email Us</span>
              </div>
              <p className="mt-1 text-xs font-medium text-foreground truncate">
                {CONTACT_EMAIL}
              </p>
            </a>
          )}

          {TELEGRAM_URL && (
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-border bg-card p-3.5 shadow-hard-sm hover:shadow-hard transition-all block group"
            >
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground">
                <Send className="size-4 text-primary" />
                <span>Telegram Channel</span>
              </div>
              <p className="mt-1 text-xs font-medium text-foreground">
                @notes_and_papers
              </p>
            </a>
          )}

          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-border bg-card p-3.5 shadow-hard-sm hover:shadow-hard transition-all block group"
            >
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground">
                <span className="size-4 text-primary font-black text-xs leading-none">📸</span>
                <span>Instagram</span>
              </div>
              <p className="mt-1 text-xs font-medium text-foreground">
                @exam.notes.and.papers
              </p>
            </a>
          )}
        </div>
      </div>

      {responseTime && <p>Typical support response time: {responseTime}</p>}
      <p>If you prefer email, put the subject and exam year in the subject line. The social channels above carry updates from the site. For a request that needs a link, a screenshot or a reply about a particular PDF, use email or the support chat so the details stay together.</p>

      <h2>Request a missing paper</h2>
      <p>Tell us the university, board or exam name. For university papers, include the course and semester, year or annual part. For school papers, include the class and whether you need a half-yearly, pre-board, model or final paper. Add the subject and year or school session. If a timetable or cover shows a paper code, include it as well. This is especially useful when two subjects have similar names or a course has several terms.</p>
      <p>If you already searched the archive, send the class or course page you tried. We can use it to see where the request belongs and distinguish a missing file from one already listed under a different title.</p>

      <h2>Report a broken PDF or a wrong detail</h2>
      <p>Use the report option on the paper page or paste that page link in your message. Say what happens when you try to open the PDF. If the paper opens but the subject, date or code is wrong, tell us what is shown in the listing and what the paper actually says. For a correction to a study guide or note, give the heading and a short description of the passage to check.</p>

      <h2>Report a copyright issue</h2>
      <p>Use the <Link href="/takedown">takedown request page</Link> for a rights claim. It explains which links, ownership details and contact information help us locate and review the material. Keep personal details out of a public reply or social post and use the form or email instead.</p>
    </ProsePage>
  );
}
