import { CONTACT_EMAIL, INSTAGRAM_URL, SITE_NAME, SITE_URL, TELEGRAM_URL } from "@/lib/env";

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

export function publisherLd() {
  const legalName = publicOwnerValue(PUBLISHER_LEGAL_NAME);
  const address = publicOwnerValue(PUBLISHER_ADDRESS);
  const contactPoint = [
    ...(CONTACT_EMAIL ? [{ "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL }] : []),
    ...(publicOwnerValue(OWNER_EMAIL) ? [{ "@type": "ContactPoint", contactType: "publisher enquiries", email: OWNER_EMAIL }] : []),
  ];
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    sameAs: [TELEGRAM_URL, INSTAGRAM_URL].filter(Boolean),
    logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-192.png` },
    ...(legalName ? { legalName } : {}),
    ...(address ? { address } : {}),
    ...(contactPoint.length ? { contactPoint } : {}),
  };
}

export function publisherContactLd() {
  return { "@context": "https://schema.org", ...publisherLd() };
}
