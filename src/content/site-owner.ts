import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/env";

const TODO = "TODO_OWNER_FILL_IN";

export const OWNER_NAME = "TODO_OWNER_FILL_IN";
export const PUBLISHER_LEGAL_NAME = "TODO_OWNER_FILL_IN";
export const PUBLISHER_ADDRESS = "TODO_OWNER_FILL_IN";
export const OWNER_EMAIL = "TODO_OWNER_FILL_IN";
export const SUPPORT_RESPONSE_TIME = "TODO_OWNER_FILL_IN";
export const TAKEDOWN_RESPONSE_TIME = "TODO_OWNER_FILL_IN";

export function publicOwnerValue(value: string) {
  const text = value.trim();
  return text && text !== TODO ? text : undefined;
}

export function publisherContactLd() {
  const legalName = publicOwnerValue(PUBLISHER_LEGAL_NAME);
  const address = publicOwnerValue(PUBLISHER_ADDRESS);
  const contactPoint = [
    ...(CONTACT_EMAIL ? [{ "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL }] : []),
    ...(publicOwnerValue(OWNER_EMAIL) ? [{ "@type": "ContactPoint", contactType: "publisher enquiries", email: OWNER_EMAIL }] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#publisher`,
    name: SITE_NAME,
    url: SITE_URL,
    ...(legalName ? { legalName } : {}),
    ...(address ? { address } : {}),
    ...(contactPoint.length ? { contactPoint } : {}),
  };
}
