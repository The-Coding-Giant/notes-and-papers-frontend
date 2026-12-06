import { SITE_URL } from "@/lib/env";

/**
 * The address the visitor really used. Behind a host such as Render the framework only knows its own internal address
 * (https://localhost:10000), so a redirect built from `request.url` sent visitors to localhost: the browser could not reach it
 * and showed "Failed to fetch" / "Load failed". The forwarded headers (or, failing that, the site address) are used instead.
 */
export function publicOrigin(headers: Headers): string {
  const host = (headers.get("x-forwarded-host") ?? headers.get("host") ?? "").split(",")[0].trim();
  const internal = !host || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(host);
  if (internal && process.env.NODE_ENV === "production") return SITE_URL;
  const proto = (headers.get("x-forwarded-proto") ?? "https").split(",")[0].trim();
  return `${proto}://${host}`;
}
