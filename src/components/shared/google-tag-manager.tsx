"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/** Google Tag Manager container (the id is public by design). The GA4 tag itself is set up inside the container, in Tag Manager. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NP926QG5";

// Same pages as Clarity: nothing is sent from account, sign-up, password-reset, upload or admin pages.
const SKIP = ["/admin", "/account", "/signup", "/forgot-password", "/upload"];

/** The standard Tag Manager loader, started right after the page becomes interactive so it never delays the first paint. */
export function GoogleTagManager() {
  const path = usePathname();
  if (!GTM_ID || SKIP.some((p) => path === p || path.startsWith(`${p}/`))) return null;
  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
