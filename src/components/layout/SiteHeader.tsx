"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { headerNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const setMenuOpen = (open: boolean) => setOpenForPath(open ? pathname : null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="border-border/80 bg-bg/92 sticky top-0 z-40 border-b backdrop-blur-sm">
      <Container className="flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Sawgat Chhetri — Home"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
        >
          <span className="border-border-strong text-fg group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg inline-flex h-8 w-8 items-center justify-center rounded-sm border font-mono text-xs font-medium tracking-tight transition-colors duration-150">
            SC
          </span>
          <span className="text-fg hidden text-sm font-medium tracking-tight sm:inline">
            Sawgat Chhetri
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {headerNav.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-sm px-3 py-1.5 text-sm transition-colors duration-150",
                      active
                        ? "text-fg font-medium"
                        : "text-fg-muted hover:text-fg hover:bg-bg-subtle"
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="bg-accent absolute inset-x-3 -bottom-[1px] h-[1.5px]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen(!menuOpen)}
          className="border-border text-fg hover:bg-bg-subtle inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors md:hidden"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </Container>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-border bg-bg border-t md:hidden"
        >
          <Container className="py-4">
            <ul className="divide-border flex flex-col divide-y">
              {headerNav.map((item, idx) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      ref={idx === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-3 text-base transition-colors",
                        active ? "text-accent font-medium" : "text-fg hover:text-accent"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="font-mono text-[11px] uppercase">Current</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
