"use client";

import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import Link from "@/components/shared/link";
import { routes } from "@/lib/routes";

export function PaperDownloadLink({ slug }: { slug: string }) {
  const { data } = useQuery({
    queryKey: ["paper-download-status"],
    queryFn: async ({ signal }): Promise<{ remaining: number | null }> => {
      const response = await fetch("/api/download-status", { signal });
      if (!response.ok) throw new Error("Download availability could not be checked.");
      return response.json();
    },
    staleTime: 0,
    retry: false,
  });
  const remaining = data?.remaining;
  const download = routes.download(slug);
  const needsLogin = remaining === 0;
  return (
    <div className="w-full space-y-2">
      <Link
        href={needsLogin ? `/login?next=${encodeURIComponent(download)}` : download}
        prefetch={false}
        rel="nofollow"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 border-2 border-border bg-primary px-3 py-2 text-center text-sm font-bold uppercase text-primary-foreground shadow-hard hover:bg-primary/95 active:translate-x-0.5 active:translate-y-0.5"
      >
        <Download className="size-5 shrink-0" aria-hidden="true" />
        {needsLogin ? "Log in to download" : "Download PDF"}
      </Link>
      {remaining != null && (
        <p className="text-sm text-muted-foreground">
          {needsLogin ? "Log in with a free account to download this paper." :
            `${remaining} free guest download${remaining === 1 ? "" : "s"} left.`}
        </p>
      )}
    </div>
  );
}
