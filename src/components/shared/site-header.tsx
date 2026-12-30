import Image from "next/image";
import Link from "@/components/shared/link";
import { SITE_NAME } from "@/lib/env";
import { routes } from "@/lib/routes";
import { getNavFlags } from "@/lib/api/nav-flags";
import { MobileMenuDrawer } from "./mobile-menu-drawer";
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
            className="size-[36px] shrink-0 border-2 border-border shadow-hard-sm sm:size-9"
          />
          <span className="min-w-0 break-words font-display text-lg uppercase leading-[1.1] tracking-wide sm:text-xl">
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
          <MobileMenuDrawer featured={RAJASTHAN_MOBILE} links={OTHER_MOBILE}>
            <ThemeToggle />
          </MobileMenuDrawer>
        </div>
      </div>
    </header>
  );
}
