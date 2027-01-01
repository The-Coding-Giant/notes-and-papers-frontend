import { NextResponse } from "next/server";
import { getAccessToken } from "@/lib/auth/session";
import { DEFAULT_FREE_DOWNLOADS, FREE_COOKIE, FREE_WINDOW_SECONDS, freeDownloads, guestWindow } from "@/lib/download-policy";
import { API_URL } from "@/lib/env";

/** How many papers a visitor may download before the site asks them to log in: the admin's setting (Settings -> Downloads before
 * login), read from the API and remembered for 30 s. If the API cannot be reached the last value (or 2) is used. */

/**
 * GET /api/download/<slug>
 * Signed-in visitors download without limit. A signed-out visitor gets the admin's number of papers first (counted in a cookie;
 * clearing it resets the count, which is accepted), then is sent to the login page.
 *
 * With `?mode=url` the answer is JSON `{ url, freeLeft }`: a short-lived link straight to the stored file, which the browser
 * then opens itself (the file never passes through this server). Without it, or when the API had to build the PDF itself,
 * the PDF is streamed as before.
 */
export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const wantsUrl = new URL(req.url).searchParams.get("mode") === "url";
  const token = await getAccessToken();

  let used = 0;
  let windowStart = Math.floor(Date.now() / 1000);
  let freeTotal = 0;
  if (!token) {
    freeTotal = (await freeDownloads()) ?? DEFAULT_FREE_DOWNLOADS;
    const win = await guestWindow();
    used = win.used;
    if (win.start !== null) windowStart = win.start;
    if (used >= freeTotal) return toLogin(req, slug);
  }

  const headers: Record<string, string> = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  else if (process.env.REVALIDATE_SECRET) headers["X-Free-Download"] = process.env.REVALIDATE_SECRET;
  else return toLogin(req, slug); // no shared secret configured: free downloads are off

  const upstream = await fetch(`${API_URL}/papers/${encodeURIComponent(slug)}/download`, {
    headers,
    redirect: "manual",
    cache: "no-store",
  }).catch(() => null);

  // A signed-out visitor's count only goes up when a file is really sent.
  const free = token ? null : { used: used + 1, total: freeTotal, start: windowStart };

  if (upstream?.status === 200 && upstream.body) return pdf(upstream.body, slug, free);

  const target = upstream?.headers.get("location");
  if (upstream && upstream.status >= 300 && upstream.status < 400 && target) {
    if (wantsUrl) return linkOnly(target, free);
    const file = await fetch(target, { cache: "no-store" }).catch(() => null);
    if (file?.ok && file.body) return pdf(file.body, slug, free);
    return unavailable();
  }
  if (upstream?.status === 404) {
    return new NextResponse("This PDF is still being prepared. Please try again later.", {
      status: 404,
    });
  }
  if (upstream?.status === 401) return toLogin(req, slug);
  if (upstream?.status === 429) {
    const body = (await upstream.json().catch(() => null)) as { error?: { message?: string } } | null;
    return new NextResponse(body?.error?.message ?? "Too many downloads. Please try again later.", {
      status: 429,
      headers: { "Retry-After": upstream.headers.get("retry-after") ?? "600" },
    });
  }
  return unavailable();
}

/** A relative redirect: it always stays on the address the visitor used (never the host's internal localhost address). */
function toLogin(_req: Request, slug: string) {
  const next = encodeURIComponent(`/papers/${slug}/download`);
  return new Response(null, { status: 307, headers: { Location: `/login?next=${next}`, "Cache-Control": "no-store" } });
}

function unavailable() {
  return new NextResponse("The file is temporarily unavailable. Please try again.", {
    status: 502,
  });
}

function countCookie(used: number, start: number) {
  const left = Math.max(60, start + FREE_WINDOW_SECONDS - Math.floor(Date.now() / 1000));
  return `${FREE_COOKIE}=${used}.${start}; Path=/; Max-Age=${left}; HttpOnly; SameSite=Lax; Secure`;
}

function linkOnly(url: string, free: { used: number; total: number; start: number } | null) {
  const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store" });
  if (free) headers.append("Set-Cookie", countCookie(free.used, free.start));
  const freeLeft = free ? Math.max(0, free.total - free.used) : null;
  return new Response(JSON.stringify({ url, freeLeft }), { headers });
}

function pdf(body: ReadableStream<Uint8Array>, slug: string, free: { used: number; total: number; start: number } | null) {
  const headers = new Headers({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename="${slug}.pdf"`,
    "Cache-Control": "no-store",
  });
  if (free) {
    headers.set("X-Free-Downloads-Left", String(Math.max(0, free.total - free.used)));
    headers.append("Set-Cookie", countCookie(free.used, free.start));
  }
  return new Response(body, { headers });
}
