import "server-only";
import { cookies } from "next/headers";
import { API_URL } from "@/lib/env";

export const FREE_COOKIE = "np_free";
export const DEFAULT_FREE_DOWNLOADS = 2;
let policy: { expires: number; count: number } | undefined;

export async function freeDownloads(): Promise<number | null> {
  if (!process.env.REVALIDATE_SECRET) return 0;
  if (policy && Date.now() < policy.expires) return policy.count;
  try {
    const response = await fetch(`${API_URL}/download-policy`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    const data = response.ok ? ((await response.json()) as { free_count?: unknown }) : null;
    if (typeof data?.free_count === "number" && Number.isSafeInteger(data.free_count) && data.free_count >= 0) {
      policy = { count: data.free_count, expires: Date.now() + 30_000 };
      return policy.count;
    }
  } catch {
    // The API still makes the final access decision.
  }
  return null;
}

export const FREE_WINDOW_SECONDS = 24 * 60 * 60;

/** The guest's free downloads inside the current 24-hour window. The cookie is "<count>.<window start in seconds>";
 * once a day has passed since the first download of the window, the count starts again. */
export async function guestWindow(): Promise<{ used: number; start: number | null }> {
  const store = await cookies();
  const [countPart, startPart] = (store.get(FREE_COOKIE)?.value ?? "").split(".");
  const count = Number.parseInt(countPart ?? "", 10);
  const start = Number.parseInt(startPart ?? "", 10);
  if (!Number.isSafeInteger(count) || count <= 0) return { used: 0, start: null };
  // An older cookie without a start time begins its window now.
  if (!Number.isSafeInteger(start)) return { used: count, start: null };
  if (Date.now() / 1000 - start >= FREE_WINDOW_SECONDS) return { used: 0, start: null };
  return { used: count, start };
}

export async function guestDownloadsUsed() {
  return (await guestWindow()).used;
}
