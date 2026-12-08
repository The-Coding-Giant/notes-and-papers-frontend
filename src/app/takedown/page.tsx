import Link from "@/components/shared/link";
import { ProsePage } from "@/components/shared/prose-page";
import { TakedownForm } from "@/components/shared/takedown-form";
import { publicOwnerValue, TAKEDOWN_RESPONSE_TIME } from "@/content/site-owner";
import { CONTACT_EMAIL } from "@/lib/env";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Copyright and takedown requests",
  description: "Request removal of material from Notes & Papers. Find out what to send and how we review copyright requests.",
  path: "/takedown",
});

export default function TakedownPage() {
  const responseTime = publicOwnerValue(TAKEDOWN_RESPONSE_TIME);
  return (
    <ProsePage
      title="Takedown request"
      path="/takedown"
      intro="If you own material published on Notes & Papers or represent the rights holder, you can ask us to review and remove it."
    >
      <h2>Who can submit a request</h2>
      <p>The rights holder or a person authorised to act for them may send a request. This can include an exam body, a publisher or someone who created the material. Explain your role in the first part of the request. For a broken link, a mislabelled paper or another problem with the archive, use the <Link href="/contact">contact page</Link> instead.</p>

      <h2>What to send</h2>
      <p>Include the full address of the Notes &amp; Papers page and say which part of it contains the material. If your request covers several pages, list the addresses separately so we can check each one. If it refers to a PDF, tell us the document title and the page or section where the material appears.</p>
      <p>Identify the work you own or represent and explain how we can verify that relationship. You can point to an official publication, give a reference that identifies the original, or describe your authorisation to act for the owner. Include your name and an email address that we can use to follow up. Send only information that helps us verify the claim.</p>
      <p>Use the form below{CONTACT_EMAIL ? <> or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></> : null}. Keep a copy of your message and the links you sent so it is easy to refer to the same request in any follow-up.</p>
      <TakedownForm />

      <h2>What happens next</h2>
      <p>We review the address, the material identified and who controls the rights. We may ask for a clearer location or further information about ownership before we can make a decision. If we confirm that material should be removed, we remove or unpublish the affected content. We may temporarily restrict an entry while checking a request.</p>
      {responseTime && <p>Typical takedown response time: {responseTime}</p>}

      <h2>If you believe a removal was a mistake</h2>
      <p>You can send a counter-notice through the same contact channel. Include the affected page, your contact details and the reason you believe the removal was mistaken. Add a reference or supporting material if it helps us check your explanation. We will review the information together with the original request and contact you if we need more detail.</p>
    </ProsePage>
  );
}
