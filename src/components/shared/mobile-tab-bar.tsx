"use client";

import { Compass, Download, Home, Search, User } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "@/components/shared/link";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

/** Primary navigation for phones, hidden from `sm` up. */
const EXPLORE_PREFIXES = ["/explore", "/exams", "/universities", "/rajasthanboard", "/notes", "/categories", "/boards", "/guides", "/papers"];
const PROFILE_PREFIXES = ["/account", "/login", "/signup", "/bookmarks", "/upload", "/forgot-password"];

const startsWith = (path: string, list: string[]) => list.some((p) => path === p || path.startsWith(`${p}/`));

export function MobileTabBar() {
  const path = usePathname() ?? "/";
  if (path.startsWith("/admin")) return null;

  const search = routes.search();
  const tabs = [
    { href: "/", label: "Home", Icon: Home, active: path === "/" },
    { href: "/explore", label: "Explore", Icon: Compass, active: startsWith(path, EXPLORE_PREFIXES) },
    { href: search, label: "Search", Icon: Search, active: path === search },
    { href: "/downloads", label: "Downloads", Icon: Download, active: path === "/downloads" },
    { href: "/account", label: "Profile", Icon: User, active: startsWith(path, PROFILE_PREFIXES) },
  ];
 
  return (
    <nav
      aria-label="Mobile tabs"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-border bg-background pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map(({ href, label, Icon, active }) => (
          <li key={href} className="min-w-0">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className="flex min-h-[48px] flex-col items-center gap-0.5 px-1 pb-1.5 pt-2 text-center text-[0.6875rem] font-bold"
            >
              <span
                className={cn(
                  "grid h-7 w-full max-w-12 place-items-center border-2 border-transparent transition-colors",
                  active && "border-border bg-primary shadow-hard-xs",
                )}
              >
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <span className={cn("max-w-full [overflow-wrap:anywhere]", active ? "text-foreground" : "text-muted-foreground")}>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
