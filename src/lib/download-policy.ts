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

export async function guestDownloadsUsed() {
  const store = await cookies();
  const count = Number.parseInt(store.get(FREE_COOKIE)?.value ?? "", 10);
  return Number.isSafeInteger(count) && count > 0 ? count : 0;
}
