"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "@/components/shared/link";
import { ChevronRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface NavItem {
  href: string;
  label: string;
}

/**
 * The phone menu: the hamburger opens a full-screen drawer that slides in from the right. It closes with the X, the
 * Escape key, or any link. The drawer is rendered into <body> because the sticky header's blur would otherwise trap it.
 */
export function MobileMenuDrawer({
  featured,
  links,
  children,
}: {
  featured: NavItem[];
  links: NavItem[];
  /** shown at the bottom of the drawer (the theme switch) */
  children?: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item = (i: number) => ({
    style: { transitionDelay: open ? `${80 + i * 35}ms` : "0ms" },
    className: cn("transition-all duration-300", open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"),
  });

  const drawer = (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed inset-0 z-[70] flex flex-col bg-background transition-[transform,visibility] duration-300 ease-out xl:hidden",
        open ? "visible translate-x-0" : "invisible translate-x-full",
      )}
    >
      <div className="flex min-h-16 shrink-0 items-center justify-between gap-2 border-b-2 border-border px-[12px] py-1">
        <Link href="/" className="flex min-w-0 items-center gap-2" aria-label="Notes & Papers home">
          <Image
            src="/favicon/android-chrome-192x192.png"
            alt=""
            width={36}
            height={36}
            className="size-[36px] shrink-0 border-2 border-border shadow-hard-sm"
          />
          <span className="font-display text-lg uppercase leading-[1.1] tracking-wide">
            Notes <span className="text-accent">&amp;</span> Papers
          </span>
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className={cn(buttonVariants({ variant: "outline", size: "icon" }), "size-[44px] cursor-pointer")}
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-5">
        <div className="grid gap-2">
          {featured.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              {...{ style: item(i).style }}
              className={cn(
                "flex min-h-14 items-center justify-between border-2 border-border bg-primary px-4 text-base font-extrabold shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
                item(i).className,
              )}
            >
              {n.label}
              <ChevronRight className="size-5" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="border-t-2 border-border/60 pt-2">
          {links.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              {...{ style: item(featured.length + i).style }}
              className={cn(
                "flex min-h-12 items-center justify-between border-b border-border/50 px-1 text-base font-semibold active:bg-muted",
                item(featured.length + i).className,
              )}
            >
              {n.label}
              <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>

      {children && (
        <div className="flex shrink-0 items-center justify-between border-t-2 border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Theme</span>
          {children}
        </div>
      )}
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={cn(buttonVariants({ variant: "outline", size: "icon" }), "size-[44px] cursor-pointer xl:hidden")}
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>
      {mounted ? createPortal(drawer, document.body) : null}
    </>
  );
}
