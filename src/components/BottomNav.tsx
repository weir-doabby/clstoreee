'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, LayoutGrid, ShoppingBag, User } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { toPersianDigits } from '@/lib/format';

const TABS = [
  { key: 'home', label: 'خانه', href: '/' },
  { key: 'categories', label: 'محصولات', href: '/product-category/' },
  { key: 'cart', label: 'سبد', href: '/cart/' },
  { key: 'wishlist', label: 'علاقه‌مندی', href: '/wishlist/' },
  { key: 'account', label: 'حساب', href: '/my/' },
] as const;

export function BottomNav() {
  const pathname = usePathname() || '/';
  const { cartCount, wishlist, mounted } = useStore();
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [highlightStyle, setHighlightStyle] = useState<React.CSSProperties>({
    opacity: 0,
    width: '0px',
    transform: 'translate3d(0px, 0, 0)',
    transition: 'none',
  });

  const activeIdx = TABS.findIndex((tab) => {
    if (tab.href === '/') return pathname === '/' || pathname === '';
    return pathname.startsWith(tab.href);
  });

  useEffect(() => {
    const idx = activeIdx >= 0 ? activeIdx : 0;
    const navEl = navRef.current;
    const tabEl = itemRefs.current[idx];
    if (!navEl || !tabEl) return;

    const update = () => {
      const navRect = navEl.getBoundingClientRect();
      const tabRect = tabEl.getBoundingClientRect();
      const left = tabRect.left - navRect.left;
      setHighlightStyle({
        transform: `translate3d(${left}px, 0, 0)`,
        width: `${tabRect.width}px`,
        opacity: activeIdx >= 0 ? 1 : 0,
        transition:
          'transform 320ms cubic-bezier(0.34, 1.45, 0.64, 1), width 240ms ease, opacity 180ms ease',
      });
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeIdx, pathname]);

  return (
    <nav
      ref={navRef}
      className="bottom-nav flex items-center justify-between gap-1"
      aria-label="ناوبری اصلی"
    >
      <span
        aria-hidden="true"
        className="bottom-nav-highlight"
        style={highlightStyle}
      />
      {TABS.map((tab, idx) => {
        const isCurrent = activeIdx === idx;
        return (
          <Link
            key={tab.key}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            aria-current={isCurrent ? 'page' : undefined}
            className="relative z-10 flex h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[var(--text-primary)]"
            href={tab.href}
          >
            <span
              className="nav-icon relative"
              data-flyer-target={
                tab.key === 'cart'
                  ? 'cart'
                  : tab.key === 'wishlist'
                  ? 'wish'
                  : undefined
              }
            >
              {tab.key === 'home' && (
                <i
                  className="fa-shiksho_face"
                  style={{ fontSize: '20px' }}
                  aria-hidden="true"
                />
              )}
              {tab.key === 'categories' && (
                <LayoutGrid size={20} strokeWidth={1.75} />
              )}
              {tab.key === 'cart' && (
                <>
                  <ShoppingBag size={20} strokeWidth={1.75} />
                  {mounted && cartCount > 0 && (
                    <span className="absolute -end-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand)] px-1 text-[9px] font-bold text-[var(--bg-primary)]">
                      {toPersianDigits(cartCount)}
                    </span>
                  )}
                </>
              )}
              {tab.key === 'wishlist' && (
                <>
                  <Heart size={20} strokeWidth={1.75} />
                  {mounted && wishlist.length > 0 && (
                    <span className="absolute -end-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand)] px-1 text-[9px] font-bold text-[var(--bg-primary)]">
                      {toPersianDigits(wishlist.length)}
                    </span>
                  )}
                </>
              )}
              {tab.key === 'account' && <User size={20} strokeWidth={1.75} />}
            </span>
            <span className="nav-label text-[10px] font-medium leading-none">
              {tab.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
