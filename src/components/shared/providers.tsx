"use client";

import { EzoicRouteHandler } from "@/components/shared/ezoic-route-handler";
import { useState } from "react";
import { ThemeProvider } from "next-themes";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { getQueryClient } from "@/lib/query-client";
import { PageViewTracker } from "./tracker";
import { Clarity } from "./clarity";
import { GoogleTagManager } from "@/components/shared/google-tag-manager";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(getQueryClient);
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <QueryClientProvider client={queryClient}>
        {children}
        <PageViewTracker />
        <Clarity />
        {process.env.NEXT_PUBLIC_EZOIC !== "off" && <EzoicRouteHandler />}
        <GoogleTagManager />
        <Toaster
          closeButton
          position="top-center"
          theme="system"
          toastOptions={{
            classNames: {
              toast: "!bg-card !text-card-foreground !border !border-border !shadow-lg",
              success: "!border-l-4 !border-l-success",
              error: "!border-l-4 !border-l-destructive",
              description: "!text-muted-foreground",
            },
          }}
        />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
