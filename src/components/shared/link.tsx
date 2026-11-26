import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * The site's link. Same as next/link, but it does not prefetch the target page by default. Prefetching asks the server for
 * the data of every link that scrolls into view; a page with 60 cards made 60 extra requests, about a tenth of all
 * traffic, on a host that counts every request. A click still opens the page; pass prefetch to turn it back on for one link.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
