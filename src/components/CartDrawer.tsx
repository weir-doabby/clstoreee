'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { FreeShippingMeter } from '@/components/FreeShippingMeter';
import { formatToman, toPersianDigits } from '@/lib/format';

export function CartDrawer() {
  const {
    cart,
    subtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
  } = useStore();

  const [confirmRemoveKey, setConfirmRemoveKey] = useState<string | null>(null);

  return (
    <div
      className={`cart-drawer-root ${cartDrawerOpen ? 'is-open' : ''}`}
      aria-hidden={!cartDrawerOpen}
    >
      <div
        className="cart-drawer-backdrop"
        onClick={() => setCartDrawerOpen(false)}
      />

      <aside
        className="cart-drawer-panel"
        aria-label="سبد خرید"
        role="dialog"
        aria-modal="true"
      >
        <div className="cart-drawer-topbar flex items-center justify-between px-4 pt-3 pb-2">
          <span className="text-sm font-semibold text-[var(--text-primary)]">
            سبد خرید {cart.length > 0 ? `(${toPersianDigits(cart.reduce((s, i) => s + i.quantity, 0))})` : ''}
          </span>
          <button
            type="button"
            className="floating-icon"
            aria-label="بستن سبد خرید"
            onClick={() => setCartDrawerOpen(false)}
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="cart-drawer-body flex flex-1 flex-col">
          {cart.length === 0 ? (
            <div className="empty-state is-compact flex-1">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-secondary)] text-[var(--text-muted)]">
                <ShoppingBag size={28} strokeWidth={1.5} />
              </div>
              <p className="empty-state-title">سبد خرید شما خالی است</p>
              <p className="empty-state-desc">
                محصولات محبوب خود را پیدا کنید و به سبد خرید اضافه نمایید.
              </p>
              <Link
                href="/shop/"
                className="btn-cta empty-state-cta mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[var(--cta-bg)] px-6 text-sm font-semibold text-[var(--cta-fg)]"
                onClick={() => setCartDrawerOpen(false)}
              >
                مشاهده فروشگاه
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 p-3">
                <FreeShippingMeter />
              </div>

              <ul className="flex-1 divide-y divide-[var(--border)]">
                {cart.map((item) => {
                  const isConfirming = confirmRemoveKey === item.key;
                  return (
                    <li key={item.key} className="cart-row py-3.5">
                      <div className="flex gap-3">
                        <Link
                          href={`/product/${item.product.slug}/`}
                          className="cart-row-media h-24 w-[72px] shrink-0 overflow-hidden rounded-lg bg-[var(--bg-secondary)]"
                          onClick={() => setCartDrawerOpen(false)}
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            className="h-full w-full object-cover"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${item.product.slug}/`}
                                className="line-clamp-2 text-xs font-medium leading-5 text-[var(--text-primary)] hover:underline"
                                onClick={() => setCartDrawerOpen(false)}
                              >
                                {item.product.title}
                              </Link>
                              <button
                                type="button"
                                aria-label="حذف"
                                className="p-1 text-[var(--text-muted)] hover:text-[var(--sale-color)]"
                                onClick={() =>
                                  setConfirmRemoveKey(isConfirming ? null : item.key)
                                }
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>

                            {(item.color || item.size) && (
                              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                                {[item.color, item.size].filter(Boolean).join(' · ')}
                              </p>
                            )}
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="qty-pill inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-1 py-0.5">
                              <button
                                type="button"
                                aria-label="افزایش تعداد"
                                className="qty-pill-btn flex h-7 w-7 items-center justify-center rounded-full hover:bg-[var(--bg-primary)]"
                                onClick={() =>
                                  updateCartQuantity(item.key, item.quantity + 1)
                                }
                              >
                                <Plus size={13} />
                              </button>
                              <span className="qty-pill-num min-w-[22px] text-center text-xs font-semibold tabular-nums">
                                {toPersianDigits(item.quantity)}
                              </span>
                              <button
                                type="button"
                                aria-label="کاهش تعداد"
                                className="qty-pill-btn flex h-7 w-7 items-center justify-center rounded-full hover:bg-[var(--bg-primary)]"
                                onClick={() => {
                                  if (item.quantity <= 1) {
                                    setConfirmRemoveKey(item.key);
                                  } else {
                                    updateCartQuantity(item.key, item.quantity - 1);
                                  }
                                }}
                              >
                                <Minus size={13} />
                              </button>
                            </div>

                            <span className="text-xs font-semibold text-[var(--text-primary)]">
                              {formatToman(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {isConfirming && (
                        <div className="cart-row-ask mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-[11px]">
                          <span className="text-[var(--text-secondary)]">
                            از سبد حذف شود؟
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              className="cart-row-ask-wish rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] px-2 py-1 font-medium"
                              onClick={() => {
                                toggleWishlist(item.product.slug, item.product.title);
                                removeFromCart(item.key);
                                setConfirmRemoveKey(null);
                              }}
                            >
                              انتقال به علاقه‌مندی
                            </button>
                            <button
                              type="button"
                              className="cart-row-ask-remove rounded-lg bg-[var(--sale-color)] px-2.5 py-1 font-medium text-white"
                              onClick={() => {
                                removeFromCart(item.key);
                                setConfirmRemoveKey(null);
                              }}
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="cart-checkout-stick sticky bottom-0 mt-auto border-t border-[var(--border)] bg-[var(--bg-primary)] py-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">جمع کل</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {formatToman(subtotal)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/cart/"
                    className="flex h-11 items-center justify-center rounded-xl border border-[var(--border)] text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary)]"
                    onClick={() => setCartDrawerOpen(false)}
                  >
                    مشاهده سبد خرید
                  </Link>
                  <Link
                    href="/checkout/"
                    className="btn-cta flex h-11 items-center justify-center rounded-xl bg-[var(--cta-bg)] text-xs font-semibold text-[var(--cta-fg)]"
                    onClick={() => setCartDrawerOpen(false)}
                  >
                    تسویه حساب
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
