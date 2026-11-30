"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOME_CARDS } from "@/data/homeCards";
import { getNavMegaMenuCategories } from "@/data/categoryPages";
import NavbarCatalogSearch from "@/components/nav/NavbarCatalogSearch";

const MENU_ITEMS = [
  // { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  // { label: "Contact", href: "/quote" },
];

export type HomeHeroNavbarProps = {
  /**
   * `overlay` — absolute strip on full-bleed heroes (home, sale Hero, marketing tops).
   * `layout` — sticky top bar for long scrolling pages (quote, PDP, studio, audit).
   */
  variant?: "overlay" | "layout";
};

export default function HomeHeroNavbar({ variant = "overlay" }: HomeHeroNavbarProps) {
  const [open, setOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [hoveredMegaCategory, setHoveredMegaCategory] = useState<string | null>(null);
  const megaCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelMegaClose = () => {
    if (megaCloseTimerRef.current) {
      clearTimeout(megaCloseTimerRef.current);
      megaCloseTimerRef.current = null;
    }
  };

  const scheduleMegaClose = () => {
    cancelMegaClose();
    megaCloseTimerRef.current = setTimeout(() => {
      setCategoriesOpen(false);
      setHoveredMegaCategory(null);
      megaCloseTimerRef.current = null;
    }, 220);
  };

  useEffect(() => () => cancelMegaClose(), []);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileSearchOpen]);

  const megaMenuTopClass =
    variant === "layout"
      ? "top-[4rem] sm:top-[4.25rem]"
      : "top-[5rem] sm:top-[5.5rem] lg:top-[5.75rem]";

  const megaCategories = useMemo(() => getNavMegaMenuCategories(), []);
  const activeMega =
    megaCategories.find((c) => c.category === hoveredMegaCategory) ?? megaCategories[0];

  const outerClassName =
    variant === "layout"
      ? "sticky top-0 z-50 w-full border-b border-white/15 bg-[var(--dark-primary-green)] px-4 py-3 sm:px-6 lg:px-8"
      : "absolute inset-x-0 top-0 z-40 bg-[var(--dark-primary-green)] px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8";

  return (
    <div className={outerClassName}>
      <nav className="relative z-0 mx-auto max-w-[1280px] overflow-visible rounded-2xl border border-white/15 bg-white/[0.03] shadow-[0_12px_50px_rgba(0,0,0,0.28)] backdrop-blur">
        <div className="relative flex items-center gap-3 overflow-visible px-4 sm:px-5 lg:px-6 py-3.5">
          {/* Desktop: menu on the left */}
          <ul className="relative z-[2] hidden min-w-0 flex-1 flex-wrap items-center justify-start gap-x-6 gap-y-2 lg:gap-x-8 md:flex">
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm lg:text-[15px] text-white/85 hover:text-white font-medium transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li
              className="relative"
              onMouseEnter={() => {
                cancelMegaClose();
                setCategoriesOpen(true);
                setHoveredMegaCategory((prev) => prev ?? megaCategories[0]?.category ?? null);
              }}
              onMouseLeave={scheduleMegaClose}
            >
              <button
                type="button"
                onClick={() =>
                  setCategoriesOpen((v) => {
                    const next = !v;
                    if (next) {
                      setHoveredMegaCategory((p) => p ?? megaCategories[0]?.category ?? null);
                    } else {
                      setHoveredMegaCategory(null);
                    }
                    return next;
                  })
                }
                className="inline-flex items-center gap-1 text-sm lg:text-[15px] text-white/85 hover:text-white font-medium transition-colors"
                aria-expanded={categoriesOpen}
                aria-haspopup="true"
              >
                Product Categories
                <svg
                  className={`h-4 w-4 shrink-0 transition-transform ${categoriesOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 8l4 4 4-4" />
                </svg>
              </button>

              <div
                className={`fixed inset-x-0 z-[100] hidden justify-center px-4 md:flex pointer-events-none ${megaMenuTopClass}`}
              >
                <div
                  onMouseEnter={cancelMegaClose}
                  onMouseLeave={() => {
                    cancelMegaClose();
                    setCategoriesOpen(false);
                    setHoveredMegaCategory(null);
                  }}
                  className={`pt-2 transition-all duration-200 ease-out ${
                    categoriesOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                >
                  <div
                    className="w-[min(1100px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-[#103a2a]/15 bg-light-theme shadow-[0_20px_50px_-12px_rgba(16,58,42,0.25)]"
                    role="region"
                    aria-label="Product categories"
                  >
                  <div className="flex justify-evenly gap-1 overflow-x-auto border-b border-[#103a2a]/10 px-2 py-2.5 sm:px-3">
                    {megaCategories.map((c) => {
                      const selected = c.category === (hoveredMegaCategory ?? megaCategories[0]?.category);
                      return (
                        <Link
                          key={c.category}
                          href={c.seeAllHref}
                          onMouseEnter={() => setHoveredMegaCategory(c.category)}
                          onFocus={() => setHoveredMegaCategory(c.category)}
                          className={[
                            "shrink-0 rounded-lg px-3 py-2 text-left text-xs font-semibold no-underline transition-colors sm:text-sm",
                            selected
                              ? "bg-[#103a2a] text-white shadow-sm"
                              : "text-[#103a2a]/80 hover:bg-[#103a2a]/8 hover:text-[#103a2a]",
                          ].join(" ")}
                        >
                          {c.title}
                        </Link>
                      );
                    })}
                  </div>

                  {activeMega && activeMega.columns.length > 0 ? (
                    <div className="flex flex-col items-stretch gap-4 p-4 md:flex-row md:items-start md:gap-5 md:p-5">
                      <div className="flex min-w-0 flex-1 flex-col gap-4 md:flex-row md:flex-wrap md:content-start md:justify-start md:gap-x-8 md:gap-y-4">
                        {activeMega.columns.map((col) => (
                          <div
                            key={col.tabId}
                            className="flex min-w-0 w-full flex-col md:w-[11.5rem] lg:w-[12.5rem]"
                          >
                            <Link
                              href={col.categoryHrefWithTab}
                              className="mb-2 inline-block shrink-0 text-sm font-bold text-[#103a2a] transition-colors hover:text-[#0f6b52]"
                            >
                              {col.label}
                            </Link>
                            <ul
                              className="max-h-[min(320px,42vh)] space-y-0.5 overflow-y-auto overscroll-contain pr-1 text-[#103a2a]/90"
                              aria-label={`${col.label} products`}
                            >
                              {col.products.length === 0 ? (
                                <li className="py-1 text-xs text-[#103a2a]/50">No products in this tab yet.</li>
                              ) : (
                                col.products.map((p) => (
                                  <li key={p.slug}>
                                    <Link
                                      href={p.href}
                                      className="block rounded-md px-1 py-1 text-left text-xs leading-snug transition-colors hover:bg-[#103a2a]/6 hover:text-[#103a2a] md:text-[13px]"
                                    >
                                      {p.title}
                                    </Link>
                                  </li>
                                ))
                              )}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {activeMega.megaMenuImage ? (
                        <Link
                          href={activeMega.seeAllHref}
                          aria-label={`Browse ${activeMega.title}`}
                          className="relative mx-auto aspect-[4/5] w-full max-w-[220px] shrink-0 overflow-hidden rounded-xl border border-[#103a2a]/10 bg-[#103a2a]/5 shadow-sm ring-[#103a2a]/0 transition-[box-shadow,opacity] hover:opacity-95 hover:ring-2 hover:ring-[#103a2a]/15 md:mx-0 md:h-[min(320px,42vh)] md:max-h-[min(320px,42vh)] md:w-[200px] md:max-w-[200px] lg:w-[220px] lg:max-w-[220px]"
                        >
                          <Image
                            src={activeMega.megaMenuImage}
                            alt={activeMega.title || "Packaging category"}
                            fill
                            className="object-cover"
                            sizes="220px"
                          />
                        </Link>
                      ) : null}
                    </div>
                  ) : (
                    <p className="px-5 py-4 text-sm text-[#103a2a]/65">
                      Browse all products in this category.
                    </p>
                  )}

                  <div className="flex justify-end border-t border-[#103a2a]/10 px-4 py-3 sm:px-5">
                    {activeMega && (
                      <Link
                        href={activeMega.seeAllHref}
                        className="text-sm font-semibold text-[#0f6b52] transition-colors hover:text-[#103a2a]"
                      >
                        See all
                      </Link>
                    )}
                  </div>
                </div>
                </div>
              </div>
            </li>
          </ul>

          {/* Logo: left on mobile; visually centered in the bar from md (desktop menus occupy both sides) */}
          <div
            className="pointer-events-none absolute left-4 top-1/2 z-[-10] flex -translate-y-1/2 translate-x-0 items-center sm:left-5 md:left-1/2 md:-translate-x-1/2"
            aria-hidden
          >
            {/* Outer h-9 = zero layout impact on bar (logo is absolute); inner chip is much taller, centered, spills vertically */}
            <span className="relative h-9 w-[152px] shrink-0 overflow-hidden sm:w-[180px] md:w-[205px] [&_img]:border-0 [&_img]:outline-none [&_span]:border-0">
              <span className="absolute left-0 right-0 top-1/2 z-[1] h-[96px] w-full -translate-y-1/2 overflow-hidden border-0 ring-0 outline-none sm:h-[112px] md:h-[132px]">
                <Image
                  src="/assets/images/logos/logo.png"
                  alt="Brandsface logo"
                  fill
                  className="border-0 object-contain object-center p-1 outline-none ring-0"
                  sizes="(max-width: 640px) 152px, (max-width: 768px) 180px, 205px"
                  priority
                />
              </span>
            </span>
          </div>
          {/* Invisible home control: bar-height only so transparent image padding / vertical spill does not drive hit area */}
          <Link
            href="/"
            aria-label="Brandsface home"
            className="absolute left-4 top-1/2 z-[3] h-9 w-[152px] -translate-y-1/2 translate-x-0 sm:left-5 sm:w-[180px] md:left-1/2 md:w-[205px] md:-translate-x-1/2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
          />

          {/* Desktop: catalog search + CTAs */}
          <div className="relative z-[2] hidden min-w-0 flex-1 items-center justify-end gap-2.5 md:flex">
            <NavbarCatalogSearch className="mr-1 w-full max-w-[200px] lg:max-w-[240px] xl:max-w-[260px]" />
            <Link
              href="/quote"
              className="nav-quote-cta inline-flex items-center justify-center rounded-full border border-[#1dd1a1] bg-[var(--dark-primary-green)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1a3d38] hover:text-white active:scale-[0.99] lg:px-5"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile: search (left of hamburger) + hamburger */}
          <div className="relative z-[2] ml-auto flex shrink-0 items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setOpen(false);
              setMobileCategoriesOpen(false);
            }}
            aria-label={mobileSearchOpen ? "Close search" : "Search products"}
            aria-expanded={mobileSearchOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/50 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform active:scale-95"
          >
            {mobileSearchOpen ? (
              <svg className="h-5 w-5 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen((v) => !v);
              setMobileSearchOpen(false);
            }}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/50 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform active:scale-95"
          >
            <span
              className={`absolute h-[2px] w-6 rounded-full bg-white/90 transition-all duration-300 ${
                open ? "rotate-45 translate-y-0" : "-translate-y-[6.5px]"
              }`}
            />
            <span
              className={`absolute h-[2px] w-6 rounded-full bg-white/90 transition-all duration-300 ${
                open ? "opacity-0 scale-x-50" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-[2px] w-6 rounded-full bg-white/90 transition-all duration-300 ${
                open ? "-rotate-45 translate-y-0" : "translate-y-[6.5px]"
              }`}
            />
          </button>
          </div>
        </div>

        {/* Mobile search reveal */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
            mobileSearchOpen ? "max-h-[88px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-white/15 bg-[var(--dark-primary-green)] px-4 py-3">
            <NavbarCatalogSearch
              tone="drawer"
              className="w-full"
              autoFocus={mobileSearchOpen}
              onNavigate={() => setMobileSearchOpen(false)}
            />
          </div>
        </div>

        {/* Mobile panel */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height] duration-400 ease-out ${
            open ? "max-h-[640px]" : "max-h-0"
          }`}
        >
          <div className="border-t border-white/15 bg-[var(--dark-primary-green)] px-4 pb-4 pt-1">
            <div className="mb-3 pt-2">
              <NavbarCatalogSearch
                tone="drawer"
                className="w-full"
                onNavigate={() => {
                  setOpen(false);
                  setMobileCategoriesOpen(false);
                }}
              />
            </div>
            <ul className="grid grid-cols-2 gap-2.5">
              {MENU_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white hover:bg-white/15 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="col-span-2">
                <button
                  type="button"
                  onClick={() => setMobileCategoriesOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-sm text-white"
                  aria-expanded={mobileCategoriesOpen}
                >
                  Categories
                  <svg
                    className={`h-4 w-4 transition-transform ${mobileCategoriesOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 8l4 4 4-4" />
                  </svg>
                </button>
                <div
                  className={`mt-2 grid grid-cols-2 gap-2 overflow-hidden transition-[max-height] duration-300 ease-out ${
                    mobileCategoriesOpen ? "max-h-[420px]" : "max-h-0"
                  }`}
                >
                  {HOME_CARDS.map((card) => (
                    <Link
                      key={card.category}
                      href={`/category/${card.category}`}
                      onClick={() => {
                        setOpen(false);
                        setMobileCategoriesOpen(false);
                      }}
                      className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs text-white hover:bg-white/15 transition-colors"
                    >
                      {card.title}
                    </Link>
                  ))}
                </div>
              </li>
            </ul>

            <div className="mt-3">
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 active:scale-[0.99]"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
