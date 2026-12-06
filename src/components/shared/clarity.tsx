"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/** Microsoft Clarity (free heatmaps and session replays). The project id is public by design. */
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "zjzvhsq1w9";

// Not loaded on account, sign-up, password-reset, upload or admin pages. The login page is recorded, with its form masked
// (data-clarity-mask on the form), so the email and password typed there never reach Clarity.
const SKIP = ["/admin", "/account", "/signup", "/forgot-password", "/upload"];

/** The script element must NOT have id="clarity": a browser exposes any element id as window.<id>, so window.clarity became the
 * element, Clarity's own function was never created and it never sent a single event (this was the whole bug). */
/** Loads the tag right after the page becomes interactive ("afterInteractive"); "lazyOnload" never fired on long pages. */
export function Clarity() {
  const path = usePathname();
  if (SKIP.some((p) => path === p || path.startsWith(`${p}/`))) return null;
  return (
    <Script id="ms-clarity-init" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
    </Script>
  );
}
