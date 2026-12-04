'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { HEADER_NAV_ITEMS, POPULAR_SEARCH_TERMS } from '@/data/storefront';
import { ShikshoLogo } from '@/components/Icons';
import { useStore } from '@/context/StoreContext';
import { searchProducts } from '@/lib/catalog';
import { formatToman, toPersianDigits } from '@/lib/format';

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    cartCount,
    wishlist,
    setCartDrawerOpen,
    user,
    mounted,
  } = useStore();

  const isHome = pathname === '/' || pathname === '';

  const [openMegaId, setOpenMegaId] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerSubId, setDrawerSubId] = useState<number | null>(null);
  const [logoIntroDone, setLogoIntroDone] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileDrawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setLogoIntroDone(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenMegaId(null);
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setDrawerSubId(null);
  }, [pathname]);

  // Meta+K / Ctrl+K shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpenMegaId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync Search native <dialog>
  useEffect(() => {
    const dialog = searchDialogRef.current;
    if (!dialog) return;
    if (searchOpen) {
      if (!dialog.open) dialog.showModal();
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [searchOpen]);

  // Sync Mobile Drawer native <dialog>
  useEffect(() => {
    const dialog = mobileDrawerRef.current;
    if (!dialog) return;
    if (mobileMenuOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchProducts(searchQuery).slice(0, 8);
  }, [searchQuery]);

  const activeDrawerSub = HEADER_NAV_ITEMS.find((i) => i.id === drawerSubId);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/search/?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className={`site-header z-50 ${scrolled ? 'is-scrolled' : ''}`}>
      {/* MOBILE HEADER */}
      <div
        className={`site-header-mobile floating-nav-mobile ${
          isHome ? 'mobile-home-header has-dark-backdrop' : ''
        }`}
      >
        <div className="floating-mobile-side">
          <button
            type="button"
            className="floating-icon mobile-menu-trigger"
            aria-label="باز کردن منو"
            aria-expanded={mobileMenuOpen}
            aria-haspopup="dialog"
            onClick={() => {
              setDrawerSubId(null);
              setMobileMenuOpen(true);
            }}
          >
            <Menu size={20} strokeWidth={1.75} />
          </button>
        </div>

        <Link className="floating-mobile-brand" aria-label="شیک‌شو" href="/">
          <ShikshoLogo className="site-logo h-4 w-auto max-w-[110px] object-contain" />
        </Link>

        <div className="floating-mobile-side">
          <button
            type="button"
            className="header-icon header-search-trigger"
            aria-label="جستجو"
            aria-keyshortcuts="Meta+K Control+K"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen(true)}
          >
            <span className="header-icon-face">
              <Search size={19} strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <dialog
        ref={mobileDrawerRef}
        className="mobile-drawer"
        aria-label="منوی اصلی"
        onClose={() => setMobileMenuOpen(false)}
        onClick={(e) => {
          if (e.target === mobileDrawerRef.current) setMobileMenuOpen(false);
        }}
      >
        <div className="mobile-drawer-panel" tabIndex={-1}>
          <div className="mobile-drawer-top">
            {activeDrawerSub ? (
              <button
                type="button"
                className="drawer-back flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)]"
                onClick={() => setDrawerSubId(null)}
              >
                <ChevronRight size={18} />
                <span>بازگشت به منو</span>
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              className="mobile-drawer-close"
              aria-label="بستن منو"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>

          <nav className="mobile-drawer-levels">
            {!activeDrawerSub ? (
              <div className="drawer-level">
                <ul className="drawer-list">
                  {HEADER_NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      {item.children ? (
                        <button
                          type="button"
                          className="drawer-link w-full justify-between"
                          onClick={() => setDrawerSubId(item.id)}
                        >
                          <span>{item.label}</span>
                          <ChevronLeft size={16} strokeWidth={1.75} />
                        </button>
                      ) : (
                        <Link
                          className="drawer-link"
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <span>{item.label}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="drawer-level is-sub">
                <div className="drawer-title px-5 pb-2 text-sm font-semibold text-[var(--text-muted)]">
                  {activeDrawerSub.label}
                </div>
                <ul className="drawer-list">
                  {activeDrawerSub.href && activeDrawerSub.href !== '#guide' && (
                    <li>
                      <Link
                        className="drawer-link drawer-all font-semibold"
                        href={activeDrawerSub.href}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span>مشاهده همه {activeDrawerSub.label}</span>
                      </Link>
                    </li>
                  )}
                  {activeDrawerSub.children?.map((sub) => (
                    <li key={sub.id}>
                      <Link
                        className="drawer-link"
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span>{sub.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </nav>

          <Link
            className="mobile-drawer-mark"
            aria-label="شیک‌شو"
            href="/"
            onClick={() => setMobileMenuOpen(false)}
          >
            <ShikshoLogo className="site-logo mobile-drawer-mark-img" />
          </Link>

          <div className="mobile-drawer-extras">
            <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
              <Link href="/my/notifications/" onClick={() => setMobileMenuOpen(false)}>
                اعلان‌ها
              </Link>
              <Link href="/wishlist/" onClick={() => setMobileMenuOpen(false)}>
                علاقه‌مندی‌ها
              </Link>
              <a
                href="https://www.instagram.com/__shiksho__"
                target="_blank"
                rel="noopener noreferrer"
              >
                اینستاگرام
              </a>
            </div>
            <button
              type="button"
              className="floating-icon"
              aria-label={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
              aria-pressed={theme === 'dark'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </dialog>

      {/* DESKTOP FLOATING HEADER */}
      <div
        className="site-header-desktop floating-nav-desktop"
        onMouseLeave={() => setOpenMegaId(null)}
      >
        <Link className="floating-nav-brand" aria-label="شیک‌شو" href="/">
          <span
            className={`logo-intro logo-intro--desktop ${
              logoIntroDone ? 'is-logo-in' : 'is-to-est'
            }`}
            aria-hidden="true"
          >
            <span className="logo-intro-board">EST. 2012</span>
            <span className="logo-intro-mark">
              <ShikshoLogo className="site-logo h-[24px] w-auto max-w-[160px] object-contain" />
            </span>
          </span>
        </Link>

        <div className="floating-nav-links">
          <nav className="flex min-w-0 flex-wrap items-center gap-0.5" aria-label="منوی اصلی">
            {HEADER_NAV_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.id}
                  className={`site-mega ${openMegaId === item.id ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="site-header-link floating-menu-trigger"
                    aria-expanded={openMegaId === item.id}
                    onClick={() =>
                      setOpenMegaId((prev) => (prev === item.id ? null : item.id))
                    }
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      strokeWidth={1.75}
                      className={`transition-transform duration-200 ${
                        openMegaId === item.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className="site-mega-panel"
                    hidden={openMegaId !== item.id}
                    aria-hidden={openMegaId !== item.id}
                  >
                    <div className="mx-auto max-w-[88rem] px-10 py-6">
                      <div className="mb-4 flex items-center justify-between gap-4 border-b border-[var(--border)] pb-3">
                        <div className="text-sm text-[var(--text-muted)]">
                          {item.href && item.href !== '#guide' ? (
                            <Link
                              className="underline underline-offset-4 hover:text-[var(--text-primary)]"
                              href={item.href}
                              onClick={() => setOpenMegaId(null)}
                            >
                              مشاهده همه {item.label}
                            </Link>
                          ) : (
                            <span>{item.label}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          className="floating-icon text-lg leading-none"
                          aria-label="بستن زیرمنو"
                          onClick={() => setOpenMegaId(null)}
                        >
                          ×
                        </button>
                      </div>

                      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[var(--border)]">
                        {[0, 1, 2].map((colIdx) => {
                          const colItems =
                            item.children?.filter((_, idx) => idx % 3 === colIdx) || [];
                          if (colItems.length === 0) return <div key={colIdx} />;
                          return (
                            <ul key={colIdx} className="space-y-0.5 px-4 first:pr-0 last:pl-0">
                              {colItems.map((sub) => (
                                <li key={sub.id}>
                                  <Link
                                    href={sub.href}
                                    className="block border-s-2 border-s-transparent px-3 py-2.5 text-[15px] font-medium leading-snug text-[var(--text-secondary)] transition-colors hover:border-s-[var(--text-primary)] hover:text-[var(--text-primary)]"
                                    onClick={() => setOpenMegaId(null)}
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <span key={item.id} className="relative inline-flex items-center">
                  <Link
                    className={`site-header-link rounded-none px-2.5 py-1 text-[15px] font-normal text-[var(--text-primary)] ${
                      pathname === item.href ? 'font-medium' : ''
                    }`}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </span>
              )
            )}
          </nav>
        </div>

        <div className="floating-nav-actions">
          <button
            type="button"
            className="header-icon header-search-trigger"
            aria-label="جستجو"
            aria-keyshortcuts="Meta+K Control+K"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen(true)}
          >
            <span className="header-icon-face">
              <Search size={18} strokeWidth={1.75} />
            </span>
          </button>

          <nav className="hidden items-stretch self-stretch md:flex">
            <button
              type="button"
              className="header-icon"
              aria-label={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
              aria-pressed={theme === 'dark'}
              onClick={toggleTheme}
            >
              <span className="header-icon-face">
                {mounted && theme === 'dark' ? (
                  <Sun size={18} strokeWidth={1.75} />
                ) : (
                  <Moon size={18} strokeWidth={1.75} />
                )}
              </span>
            </button>

            <Link
              className="header-icon"
              aria-label={user ? 'حساب کاربری' : 'ورود'}
              href={user ? '/my/' : '/sign-in/'}
            >
              <span className="header-icon-face">
                <User size={18} strokeWidth={1.75} />
              </span>
            </Link>

            <Link className="header-icon" aria-label="علاقه‌مندی" href="/wishlist/">
              <span className="header-icon-face relative" data-flyer-target="wish">
                <Heart size={18} strokeWidth={1.75} />
                {mounted && wishlist.length > 0 && (
                  <span className="header-icon-count">
                    {toPersianDigits(wishlist.length)}
                  </span>
                )}
              </span>
            </Link>

            <button
              type="button"
              className="header-icon"
              aria-label="سبد خرید"
              onClick={() => setCartDrawerOpen(true)}
            >
              <span className="header-icon-face relative" data-flyer-target="cart">
                <ShoppingBag size={18} strokeWidth={1.75} />
                {mounted && cartCount > 0 && (
                  <span className="header-icon-count">
                    {toPersianDigits(cartCount)}
                  </span>
                )}
              </span>
            </button>
          </nav>
        </div>
      </div>

      {/* UNIFIED FLOATING SEARCH DIALOG (DESKTOP & MOBILE) */}
      <dialog
        ref={searchDialogRef}
        className="floating-search-dialog"
        aria-label="جستجوی محصولات"
        onClose={() => setSearchOpen(false)}
        onClick={(e) => {
          if (e.target === searchDialogRef.current) setSearchOpen(false);
        }}
      >
        <div className="floating-panel-heading">
          <span>جستجو</span>
          <button
            type="button"
            className="floating-icon"
            aria-label="بستن جستجو"
            onClick={() => setSearchOpen(false)}
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <form
            className="flex h-12 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 focus-within:border-[var(--text-primary)]"
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <Search size={18} className="shrink-0 text-[var(--text-muted)]" />
            <input
              ref={searchInputRef}
              aria-label="جستجوی محصول"
              placeholder="جستجوی محصول..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
              autoComplete="off"
              name="q"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="pressable-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
                aria-label="پاک‌کردن جستجو"
                onClick={() => {
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            )}
          </form>

          <div className="mt-5">
            {!searchQuery.trim() ? (
              <div className="flex flex-col gap-4">
                <p className="text-sm text-[var(--text-secondary)]">
                  نام محصول، دسته یا رنگ مورد نظر را بنویسید.
                </p>
                <div>
                  <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                    جستجوهای پرطرفدار
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCH_TERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="search-pill rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs transition hover:border-[var(--text-primary)]"
                        onClick={() => setSearchQuery(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="py-8 text-center text-sm text-[var(--text-secondary)]">
                محصولی با عبارت «{searchQuery}» پیدا نشد.
              </div>
            ) : (
              <div>
                <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>نتایج پیشنهادی</span>
                  <Link
                    href={`/search/?q=${encodeURIComponent(searchQuery.trim())}`}
                    className="underline underline-offset-4 hover:text-[var(--text-primary)]"
                    onClick={() => setSearchOpen(false)}
                  >
                    مشاهده همه نتایج
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {searchResults.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/product/${item.slug}/`}
                      className="group flex flex-col gap-2 rounded-xl border border-transparent p-2 transition hover:border-[var(--border)] hover:bg-[var(--bg-secondary)]"
                      onClick={() => setSearchOpen(false)}
                    >
                      <div className="aspect-[3/4] overflow-hidden rounded-lg bg-[var(--bg-secondary)]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <span className="line-clamp-2 text-xs font-medium leading-5 text-[var(--text-primary)]">
                        {item.title}
                      </span>
                      <span className="text-xs text-[var(--text-secondary)]">
                        {formatToman(item.price)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </header>
  );
}
