"use client";

import { useEffect, useRef } from "react";

/**
 * Ads switch: set NEXT_PUBLIC_ADS=on to show ads, anything else (or unset) keeps every slot empty.
 * The unit keys below are public (they are in every page's source); they are not secrets.
 * Each page should use at most one "banner" and one "native" slot (the ad scripts use fixed ids).
 */
const ADS_ON = process.env.NEXT_PUBLIC_ADS === "on";
const BANNER_KEY = "59bd9d3c93f0d9a70840ee8c864778d4";
const NATIVE_KEY = "43cb91e9134f5bce5e5fbc6f4d8afeef";

export function AdSlot({ kind = "banner", className = "" }: { kind?: "banner" | "native"; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!ADS_ON || !el) return;
    let done = false;
    const load = () => {
      if (done || el.childElementCount) return;
      done = true;
      if (kind === "banner") {
        const options = document.createElement("script");
        options.text = `atOptions = {'key':'${BANNER_KEY}','format':'iframe','height':250,'width':300,'params':{}};`;
        const invoke = document.createElement("script");
        invoke.src = `https://bauval.org/22/${BANNER_KEY}`;
        invoke.setAttribute("data-cfasync", "false");
        el.appendChild(options);
        el.appendChild(invoke);
      } else {
        const box = document.createElement("div");
        box.id = `container-${NATIVE_KEY}`;
        const invoke = document.createElement("script");
        invoke.async = true;
        invoke.src = `https://bauval.org/21/${NATIVE_KEY}`;
        invoke.setAttribute("data-cfasync", "false");
        el.appendChild(box);
        el.appendChild(invoke);
      }
    };
    // Load only when the slot is about to scroll into view, so ads never slow the first screen.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [kind]);

  if (!ADS_ON) return null;
  return (
    <aside aria-label="Advertisement" className={`mx-auto flex w-full max-w-3xl flex-col items-center gap-1 ${className}`}>
      <span className="text-xs text-muted-foreground">Advertisement</span>
      <div ref={host} className="w-full" style={{ minHeight: kind === "banner" ? 250 : 120 }} />
    </aside>
  );
}
