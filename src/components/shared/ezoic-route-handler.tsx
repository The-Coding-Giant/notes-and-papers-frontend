"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Ezoic = { cmd: Array<() => void>; showAds: (...ids: number[]) => void; destroyPlaceholders: (...ids: number[]) => void };

/** Ezoic scans the page once on load. On a client-side page change, clear the old ad slots and scan the new page. */
export function EzoicRouteHandler() {
  const pathname = usePathname();
  useEffect(() => {
    const w = window as unknown as { ezstandalone?: Partial<Ezoic> };
    w.ezstandalone = w.ezstandalone || {};
    w.ezstandalone.cmd = w.ezstandalone.cmd || [];
    w.ezstandalone.cmd.push(() => {
      const ez = w.ezstandalone as Ezoic;
      ez.destroyPlaceholders();
      requestAnimationFrame(() => ez.showAds());
    });
  }, [pathname]);
  return null;
}
