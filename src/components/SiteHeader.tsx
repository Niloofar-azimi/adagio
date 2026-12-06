"use client";

import Link from "next/link";
import { useState } from "react";

/** Navigation labels/paths taken from the reference site. */
const NAV_LINKS = [
  { href: "/store", label: "فروشگاه" },
  { href: "/blog", label: "بلاگ" },
  { href: "/store/collections", label: "کالکشن‌ها" },
  { href: "/store/categories", label: "دستبه‌بندی" },
  { href: "/store/order-guide", label: "راهنمای‌خرید" },
  { href: "/about", label: "درباره" },
  { href: "/contact-me", label: "تماس" },
];

const ICON_CLASS =
  "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 active:bg-white/12";

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path
        d="M12 20.6 10.6 19.4C5.4 14.7 2 11.6 2 8.4 2 5.4 4.4 3 7.4 3c1.7 0 3.4.8 4.6 2.1C13.2 3.8 14.9 3 16.6 3 19.6 3 22 5.4 22 8.4c0 3.2-3.4 6.3-8.6 11L12 20.6Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 4h2l2.2 10.4a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.2L20 8H6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="19.5" r="1.3" />
      <circle cx="17" cy="19.5" r="1.3" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

/**
 * Site-wide sticky navigation. The only client-side state is the mobile menu
 * toggle; everything else is presentational.
 */
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50">
      <nav
        aria-label="ناوبری اصلی"
        className="flex h-16 items-center justify-between gap-3 border-b border-white/8 bg-[rgba(9,9,9,0.78)] px-4 backdrop-blur-[20px] md:h-20 md:px-10 lg:px-16"
      >
        <Link
          href="/"
          className="shrink-0 rounded-sm font-logo text-[24px] italic tracking-[0.3px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 md:text-[26px]"
          style={{ direction: "ltr" }}
        >
          Adagio
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-7 md:flex lg:gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm tracking-[0.2px] text-foreground/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-1 md:flex lg:gap-2">
          <Link href="/store" aria-label="جستجو" className={ICON_CLASS}>
            <SearchIcon />
          </Link>
          <Link href="/store/wishlist" aria-label="علاقه‌مندی‌ها" className={ICON_CLASS}>
            <HeartIcon />
          </Link>
          <Link href="/store/cart" aria-label="سبد خرید" className={ICON_CLASS}>
            <CartIcon />
          </Link>
          <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center">
            <span className="h-8 w-8 animate-pulse rounded-full bg-white/10" />
          </span>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-0.5 md:hidden">
          <Link href="/store" aria-label="جستجو" className={ICON_CLASS}>
            <SearchIcon />
          </Link>
          <Link href="/store/cart" aria-label="سبد خرید" className={ICON_CLASS}>
            <CartIcon />
          </Link>
          <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center">
            <span className="h-8 w-8 animate-pulse rounded-full bg-white/10" />
          </span>
          <button
            type="button"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((value) => !value)}
            className={ICON_CLASS}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-b border-white/8 bg-[rgba(9,9,9,0.96)] backdrop-blur-[20px] md:hidden"
        >
          <nav aria-label="منوی موبایل" className="flex flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-foreground/85 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
