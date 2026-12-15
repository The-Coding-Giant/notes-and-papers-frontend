import Image from "next/image";
import Link from "@/components/shared/link";
import { Menu } from "lucide-react";
import { SITE_NAME } from "@/lib/env";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { DetailsMenu } from "@/components/ui/details-menu";
import { getNavFlags } from "@/lib/api/nav-flags";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";

export async function SiteHeader() {
  const flags = await getNavFlags();
  const NAV = [
    { href: routes.rbse, label: "RBSE Board" },
    { href: routes.uniraj, label: "UNIRAJ Jaipur" },
    { href: routes.rtu, label: "RTU Kota" },
    { href: routes.guides, label: "Guides" },
    ...(flags.notes ? [{ href: "/notes", label: "Notes" }] : []),
    { href: "/search", label: "Search" },
  ];
  const RAJASTHAN_MOBILE = [
    { href: routes.rbse, label: "RBSE Board" },
    { href: routes.uniraj, label: "UNIRAJ" },
    { href: routes.rtu, label: "RTU" },
  ];
  const OTHER_MOBILE = [
    { href: routes.boards, label: "All School Boards" },
    { href: routes.universities, label: "All Universities" },
    { href: routes.exams, label: "Competitive Exams" },
    { href: routes.categories, label: "Categories" },
    { href: routes.guides, label: "Guides" },
    ...(flags.notes ? [{ href: "/notes", label: "Notes" }] : []),
    { href: "/search", label: "Search Papers" },
    ...(flags.uploads ? [{ href: "/upload", label: "Upload" }] : []),
    { href: "/account", label: "My Account" },
    { href: "/contact", label: "Help and support" },
  ];
  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-background/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-[12px] py-1 sm:gap-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2" aria-label={`${SITE_NAME} home`}>
          <Image
            src="/favicon/android-chrome-192x192.png"
            alt="Notes & Papers Logo"
            width={36}
            height={36}
            priority
            className="size-[32px] shrink-0 border-2 border-border shadow-hard-sm sm:size-9"
          />
          <span className="min-w-0 break-words font-display text-sm uppercase leading-[1.15] tracking-wide sm:text-xl">
            Notes <span className="text-accent">&amp;</span> Papers
          </span>
        </Link>

        <NavLinks items={NAV} />

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          {/* a thin line separates the theme switch from the account buttons */}
          <span aria-hidden="true" className="mx-0.5 hidden h-6 w-0.5 bg-border/60 sm:block" />
          <UserMenu />
          {/* <details> keeps the mobile menu working with JavaScript disabled */}
          <DetailsMenu
            className="relative xl:hidden"
            summary={
              <summary
                aria-label="Open menu"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "size-[44px] cursor-pointer list-none",
                )}
              >
                <Menu className="size-5" aria-hidden="true" />
              </summary>
            }
          >
            <nav
              aria-label="Mobile"
              className="absolute right-0 top-full mt-2 max-h-[65dvh] w-64 max-w-[calc(100vw-24px)] space-y-1 overflow-y-auto border-2 border-border bg-card p-2 shadow-hard"
            >
              <div className="border-b-2 border-border/60 pb-1 mb-1">
                {RAJASTHAN_MOBILE.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    className="flex min-h-11 items-center px-3 py-2 text-sm font-bold bg-primary/20 hover:bg-primary my-1 transition-colors"
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
              <div>
                {OTHER_MOBILE.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    className="flex min-h-11 items-center px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
              <div className="border-t-2 border-border/60 pt-2.5 mt-2 px-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Theme
                </span>
                <ThemeToggle />
              </div>
            </nav>
          </DetailsMenu>
        </div>
      </div>
    </header>
  );
}
