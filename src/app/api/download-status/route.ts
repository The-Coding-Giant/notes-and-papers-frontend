import { getAccessToken } from "@/lib/auth/session";
import { freeDownloads, guestDownloadsUsed } from "@/lib/download-policy";

export async function GET() {
  const signedIn = Boolean(await getAccessToken());
  const [limit, used] = signedIn
    ? [null, 0]
    : await Promise.all([freeDownloads(), guestDownloadsUsed()]);
  return Response.json(
    { remaining: limit === null ? null : Math.max(0, limit - used) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
