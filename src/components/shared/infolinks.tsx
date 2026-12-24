"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/** Infolinks (in-text ads). The publisher id is public by design. Set NEXT_PUBLIC_INFOLINKS=off to switch it off. */
const PID = 3450986;
const ON = process.env.NEXT_PUBLIC_INFOLINKS !== "off";

// Never on account, sign-up, password-reset, upload or admin pages, nor on the PDF download pages.
const SKIP = ["/admin", "/account", "/signup", "/login", "/forgot-password", "/upload"];

/** Loads the Infolinks script once the page is interactive, so it never delays the first paint. */
export function Infolinks() {
  const path = usePathname();
  if (!ON || SKIP.some((p) => path === p || path.startsWith(`${p}/`)) || /^\/papers\/[^/]+\/download/.test(path)) return null;
  return (
    <>
      <Script id="infolinks-pid" strategy="afterInteractive">
        {`var infolinks_pid = ${PID}; var infolinks_wsid = 0;`}
      </Script>
      <Script id="infolinks-main" strategy="afterInteractive" src="//resources.infolinks.com/js/infolinks_main.js" />
    </>
  );
}
