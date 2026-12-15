"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/lib/nav";
import { Logo } from "@/components/Logo";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function DesktopNav() {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    function close(event: Event) {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof MouseEvent && nav.current?.contains(event.target as Node)) return;
      setOpenLabel(null);
    }
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const pill =
    "inline-flex h-11 items-center gap-1 whitespace-nowrap px-2.5 text-sm font-semibold uppercase transition-opacity duration-300";

  return (
    <nav ref={nav} aria-label="Primary Navigation" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {NAV_ITEMS.map((item) => {
          const open = openLabel === item.label;
          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenLabel(item.label)}
              onMouseLeave={() => item.children && setOpenLabel(null)}
            >
              <Link
                href={item.href}
                prefetch={false}
                aria-haspopup={item.children ? "true" : undefined}
                aria-expanded={item.children ? open : undefined}
                onClick={(event) => {
                  if (!item.children) return;
                  if (item.href === "#") event.preventDefault();
                  setOpenLabel(item.label);
                }}
                className={`${pill} ${item.label === "Support Us" ? "border border-[var(--btn-bg)] bg-[var(--btn-bg)] text-[var(--btn-fg)] hover:opacity-80" : ""}`}
              >
                {item.label}
                {item.children && <Chevron open={open} />}
              </Link>
              {item.children && (
                <div className={`absolute top-full left-0 pt-2 ${open ? "block" : "hidden"}`}>
                  <ul className="min-w-64 bg-white p-2 text-ink shadow-lg">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} prefetch={false} className="type-nav block whitespace-nowrap px-4 py-3 hover:bg-mist">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    dialog.current?.querySelector<HTMLElement>("[data-close]")?.focus();
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const items = Array.from(dialog.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
      (item) => item.offsetParent !== null,
    );
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      onKeyDown={onKeyDown}
      className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-page text-fg duration-300 lg:hidden ${open ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]"}`}
    >
      <div className="page-wrap flex h-[var(--nav-height)] shrink-0 items-center justify-between">
        <Logo className="h-12" />
        <button
          type="button"
          data-close
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-3 flex h-12 w-12 items-center justify-center"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile Navigation" className="page-wrap flex-1 py-6">
        <ul>
          {NAV_ITEMS.map((item) => {
            const isOpen = expanded === item.label;
            return (
              <li key={item.label} className="border-b border-fg/20">
                <Link
                  href={item.href}
                  prefetch={false}
                  aria-expanded={item.children ? isOpen : undefined}
                  onClick={(event) => {
                    if (item.children) {
                      if (item.href === "#") event.preventDefault();
                      setExpanded(isOpen ? null : item.label);
                    } else {
                      onClose();
                    }
                  }}
                  className="type-heading-xs flex items-center justify-between py-4"
                >
                  {item.label}
                  {item.children && <Chevron open={isOpen} />}
                </Link>
                {item.children && isOpen && (
                  <ul className="pb-4 pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} prefetch={false} onClick={onClose} className="type-body-md block py-2">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="page-wrap shrink-0 pb-8">
        <Link href="/isoc-affiliations/" prefetch={false} onClick={onClose} className="btn btn-navy w-full justify-center">
          Affiliate Your ISoc
        </Link>
      </div>
    </div>
  );
}

/** `top` and `hero` sit over a dark hero; `page` follows the theme. */
type Bar = "top" | "hero" | "page";

const BAR_CLASS: Record<Bar, string> = {
  top: "on-dark bg-transparent",
  hero: "on-dark bg-transparent",
  page: "bg-page",
};

/** The dark wash behind the bar. It fades with the bar's own colour so a ToneStage and the bar change together. */
const WASH_CLASS: Record<Bar, string> = {
  top: "from-night/80 opacity-100",
  hero: "from-night from-55% opacity-100",
  page: "from-night/80 opacity-0",
};

export function SiteHeader() {
  const pathname = usePathname();
  const [bar, setBar] = useState<Bar>(pathname === "/" ? "top" : "page");
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function update() {
      // Read each time: a ToneStage changes its own data-hero as its colour changes.
      const heroes = Array.from(document.querySelectorAll("[data-hero=dark]"));
      const line = header.current?.offsetHeight ?? 0;
      const over = heroes.some((hero) => {
        const box = hero.getBoundingClientRect();
        return box.top <= line && box.bottom > line;
      });
      setBar(over ? (window.scrollY > 8 ? "hero" : "top") : "page");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    opener.current?.focus();
  }, []);

  return (
    <>
      <header ref={header} style={{ viewTransitionName: "site-header" }} className={`fixed inset-x-0 top-0 z-40 text-fg transition-colors duration-[750ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${BAR_CLASS[bar]}`}>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b to-transparent transition-opacity duration-[750ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${WASH_CLASS[bar]}`}
        />
        <div className="page-wrap relative flex h-[var(--nav-height)] items-center justify-between gap-4">
          <Link href="/" aria-label="FOSIS home" className="shrink-0">
            <Logo className="h-12 transition-colors duration-[750ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none lg:h-14" />
          </Link>
          <DesktopNav />
          <button
            ref={opener}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="-mr-3 ml-auto flex h-12 w-12 items-center justify-center lg:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>
      <MobileDrawer open={menuOpen} onClose={closeMenu} />
    </>
  );
}
