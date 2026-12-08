"use client";

import { Compass, Download, Home, User } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "@/components/shared/link";
import { cn } from "@/lib/utils";

/** Phones only (hidden from `sm` up): the four places a visitor goes most, always one tap away. */
const EXPLORE_PREFIXES = ["/explore", "/exams", "/universities", "/rajasthanboard", "/notes", "/categories", "/boards", "/guides", "/papers", "/search"];
const PROFILE_PREFIXES = ["/account", "/login", "/signup", "/bookmarks", "/upload", "/forgot-password"];

const startsWith = (path: string, list: string[]) => list.some((p) => path === p || path.startsWith(`${p}/`));

export function MobileTabBar() {
  const path = usePathname() ?? "/";
  if (path.startsWith("/admin")) return null;

  const tabs = [
    { href: "/", label: "Home", Icon: Home, active: path === "/" },
    { href: "/explore", label: "Explore", Icon: Compass, active: startsWith(path, EXPLORE_PREFIXES) },
    { href: "/downloads", label: "Downloads", Icon: Download, active: path === "/downloads" },
    { href: "/account", label: "Profile", Icon: User, active: startsWith(path, PROFILE_PREFIXES) },
  ];

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-border bg-background pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <ul className="grid grid-cols-4">
        {tabs.map(({ href, label, Icon, active }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className="flex flex-col items-center gap-0.5 px-1 pb-1.5 pt-2 text-[11px] font-bold"
            >
              <span
                className={cn(
                  "grid h-7 w-12 place-items-center border-2 border-transparent transition-colors",
                  active && "border-border bg-primary shadow-hard-xs",
                )}
              >
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <span className={cn(active ? "text-foreground" : "text-muted-foreground")}>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
