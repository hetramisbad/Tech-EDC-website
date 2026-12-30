"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, site } from "@/content/site";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";
import { SmartLink } from "./SmartLink";

const icons: Record<string, IconName> = { Team: "team", Sponsors: "sponsor", Blog: "blog" };

/** Sticky frosted bar with no edge line, so the page melts into it on scroll: logo left, a few links right. Short enough to need no menu on phones. */
export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fade-down sticky top-0 z-50 bg-overlay backdrop-blur-[40px]">
      <nav aria-label="Main" className="container-page flex h-[var(--nav-height)] items-center justify-between gap-3">
        <Link href="/" aria-label={`${site.name} home`} className="-m-1 rounded-control p-1">
          <Logo />
        </Link>
        <ul className="-mr-2 flex items-center sm:-mr-3 sm:gap-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <SmartLink
                href={item.href}
                external={item.external}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className="flex h-11 items-center gap-1.5 rounded-control border border-transparent px-2 text-sm font-medium text-fg transition-colors duration-150 hover:bg-surface-raised aria-[current=page]:border-border aria-[current=page]:bg-surface-raised sm:px-3 sm:text-base"
              >
                <Icon name={icons[item.label] ?? "arrow-right"} className="hidden sm:block" />
                {item.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function isCurrent(pathname: string, href: string) {
  return href !== "/" && href.startsWith("/") && `${pathname}/`.replace("//", "/").startsWith(href);
}
