"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/data/nav";
import { Logo } from "./Logo";

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} fill="currentColor">
      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" />
    </svg>
  );
}

export function HeaderClient({ mainNav, secondaryNav }: { mainNav: NavItem[]; secondaryNav: { label: string; href: string }[] }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus on navigation.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close the desktop dropdown on outside click or Escape.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-sand-50/90 backdrop-blur supports-[backdrop-filter]:bg-sand-50/75">
      <div className="container-x flex h-16 items-center gap-6 lg:gap-3 xl:gap-6 lg:h-[4.5rem]">
        <Link href="/" className="shrink-0" aria-label="RajasthanRoutes home">
          <Logo />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden flex-1 lg:block">
          <ul className="flex items-center xl:gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.label} className="relative" onMouseLeave={() => setOpenMenu(null)}>
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    onMouseEnter={() => setOpenMenu(item.label)}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[0.875rem] xl:px-3 xl:text-[0.92rem] font-medium transition-colors hover:text-terracotta-dark ${
                      isActive(item.href) ? "text-terracotta-dark" : "text-ink"
                    }`}
                  >
                    {item.label}
                    <Chevron open={openMenu === item.label} />
                  </button>
                  {openMenu === item.label && (
                    <div className="absolute left-0 top-full pt-2">
                      <ul
                        className={`card grid gap-0.5 p-2 ${item.children.length > 8 ? "w-[26rem] grid-cols-2" : "w-64"}`}
                      >
                        {item.children.map((c) => (
                          <li key={c.href + c.label} className={c.label.startsWith("All ") ? "col-span-full border-t border-line mt-1 pt-1" : ""}>
                            <Link
                              href={c.href}
                              className={`block rounded-lg px-3 py-2 text-sm hover:bg-sand-100 ${
                                c.label.startsWith("All ") ? "font-semibold text-terracotta-dark" : "text-ink"
                              }`}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-full px-2 py-2 text-[0.875rem] xl:px-3 xl:text-[0.92rem] font-medium transition-colors hover:text-terracotta-dark ${
                      isActive(item.href) ? "text-terracotta-dark" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <ul className="hidden items-center gap-4 text-sm text-muted xl:flex">
            {secondaryNav.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-ink">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact-us/#enquiry" className="btn-primary hidden whitespace-nowrap sm:inline-flex">
            Enquire Now
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-sand-100 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-sand-50 lg:hidden">
          <nav aria-label="Mobile" className="container-x py-4">
            <ul className="divide-y divide-line">
              {mainNav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-3.5 text-left text-base font-medium"
                        aria-expanded={mobileSection === item.label}
                        onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)}
                      >
                        {item.label}
                        <Chevron open={mobileSection === item.label} />
                      </button>
                      {mobileSection === item.label && (
                        <ul className="grid grid-cols-2 gap-x-4 pb-3">
                          {item.children.map((c) => (
                            <li key={c.href + c.label}>
                              <Link href={c.href} className="block py-2 text-[0.95rem] text-muted hover:text-ink">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={item.href} className="block py-3.5 text-base font-medium">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              {secondaryNav.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="block py-3.5 text-base font-medium">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact-us/#enquiry" className="btn-primary mt-6 w-full py-3">
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
