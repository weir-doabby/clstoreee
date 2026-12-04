'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Gift, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { FreeShippingMeter } from '@/components/FreeShippingMeter';
import { formatToman, toPersianDigits } from '@/lib/format';

const GIFT_DESIGNS = [
  { id: 'minimal', name: 'کارت تبریک مینیمال شیک‌شو', price: 95_000 },
  { id: 'birthday', name: 'کارت هدیه تولدت مبارک', price: 95_000 },
  { id: 'love', name: 'کارت هدیه با عشق', price: 95_000 },
];

export default function CartPage() {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingCost,
    total,
    appliedVoucher,
    updateCartQuantity,
    removeFromCart,
    attachGiftToCartItem,
    applyPromoCode,
    clearPromoCode,
    toggleWishlist,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [giftTargetKey, setGiftTargetKey] = useState<string | null>(null);
  const [giftDesignId, setGiftDesignId] = useState('minimal');
  const [giftFrom, setGiftFrom] = useState('');
  const [giftMsg, setGiftMsg] = useState('');
  const [giftFlipped, setGiftFlipped] = useState(false);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    if (res.ok) {
      setPromoError('');
      setPromoInput('');
      showToast(res.message);
    } else {
      setPromoError(res.message);
    }
  };

  const openGiftModal = (key: string) => {
    const item = cart.find((c) => c.key === key);
    setGiftTargetKey(key);
    setGiftDesignId(item?.gift?.designId || 'minimal');
    setGiftFrom(item?.gift?.from || '');
    setGiftMsg(item?.gift?.message || '');
    setGiftFlipped(false);
  };

  const saveGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftTargetKey) return;
    const d = GIFT_DESIGNS.find((x) => x.id === giftDesignId) || GIFT_DESIGNS[0];
    attachGiftToCartItem(giftTargetKey, {
      designId: d.id,
      designName: d.name,
      from: giftFrom.trim(),
      message: giftMsg.trim(),
      price: d.price,
    });
    setGiftTargetKey(null);
    showToast('کارت تبریک هدیه به محصول اضافه شد');
  };

  if (cart.length === 0) {
    return (
      <main className="page-shell page-shell-narrow page-shell-nav-clear">
        <div className="empty-state has-art">
          <div className="empty-art empty-art-cart mx-auto mb-2 flex justify-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--es-pink)]/45 text-[var(--text-primary)]">
              <ShoppingBag size={46} strokeWidth={1.3} className="ea-bag" />
            </div>
          </div>
          <h1 className="empty-state-title">سبد خرید شما خالی است</h1>
          <p className="empty-state-desc">
            مدل‌های مورد علاقه خود را انتخاب کنید تا سفارش شما آماده ارسال شود.
          </p>
          <Link
            href="/shop/"
            className="btn-cta empty-state-cta inline-flex items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
          >
            رفتن به فروشگاه
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear gap-6">
      <h1 className="text-2xl font-medium">سبد خرید</h1>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 p-4">
        <FreeShippingMeter />
      </div>

      <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] px-4">
        {cart.map((item) => (
          <div key={item.key} className="cart-row py-4">
            <div className="flex gap-4">
              <Link
                href={`/product/${item.product.slug}/`}
                className="cart-row-media h-28 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-secondary)]"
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
                      className="text-sm font-medium text-[var(--text-primary)] hover:underline"
                    >
                      {item.product.title}
                    </Link>
                    <button
                      type="button"
                      aria-label="حذف از سبد"
                      className="text-[var(--text-muted)] hover:text-[var(--sale-color)]"
                      onClick={() => removeFromCart(item.key)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {(item.color || item.size) && (
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {[item.color, item.size].filter(Boolean).join(' · ')}
                    </p>
                  )}

                  {item.gift ? (
                    <div className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-lg bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px]">
                      <Gift size={13} className="text-[var(--text-primary)]" />
                      <span>
                        {item.gift.designName} ({formatToman(item.gift.price)})
                      </span>
                      <button
                        type="button"
                        onClick={() => openGiftModal(item.key)}
                        className="underline underline-offset-4"
                      >
                        ویرایش
                      </button>
                      <button
                        type="button"
                        onClick={() => attachGiftToCartItem(item.key, undefined)}
                        className="text-[var(--sale-color)]"
                      >
                        حذف
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openGiftModal(item.key)}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Gift size={13} />
                      <span>افزودن کارت تبریک هدیه</span>
                    </button>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="qty-pill inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-1.5 py-0.5">
                      <button
                        type="button"
                        aria-label="افزایش"
                        className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[var(--bg-primary)]"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                      >
                        <Plus size={14} />
                      </button>
                      <span className="min-w-[26px] text-center text-xs font-semibold tabular-nums">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        aria-label="کاهش"
                        className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[var(--bg-primary)]"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                      >
                        <Minus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        toggleWishlist(item.product.slug, item.product.title);
                        removeFromCart(item.key);
                      }}
                      className="text-[11px] text-[var(--text-muted)] underline underline-offset-4"
                    >
                      انتقال به علاقه‌مندی
                    </button>
                  </div>

                  <span className="text-sm font-semibold">
                    {formatToman((item.product.price + (item.gift?.price || 0)) * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PROMO CODE & SUMMARY */}
      <div className="grid gap-4 md:grid-cols-2">
        <form
          onSubmit={handlePromo}
          className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4"
        >
          <p className="mb-2 text-xs font-medium text-[var(--text-secondary)]">
            کد تخفیف یا هدیه (نمونه: WELCOME10 یا SHIKSHO15)
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              dir="ltr"
              placeholder="CODE..."
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              className="shiksho-input h-10 flex-1 text-left font-mono text-xs uppercase"
            />
            <button
              type="submit"
              className="rounded-xl bg-[var(--brand)] px-4 text-xs font-semibold text-[var(--bg-primary)]"
            >
              اعمال
            </button>
          </div>
          {promoError && <p className="field-error mt-1.5 text-xs">{promoError}</p>}
          {appliedVoucher && (
            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[var(--success-bg)] px-3 py-2 text-xs text-[var(--success)]">
              <span>
                کد {appliedVoucher.code}: {appliedVoucher.amountLabel}
              </span>
              <button
                type="button"
                onClick={clearPromoCode}
                className="underline underline-offset-4"
              >
                حذف
              </button>
            </div>
          )}
        </form>

        <div className="flex flex-col gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/40 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--text-secondary)]">جمع کالاها</span>
            <span>{formatToman(subtotal)}</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-[var(--success)]">
              <span>تخفیف</span>
              <span>−{formatToman(discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-[var(--text-secondary)]">هزینه ارسال پستی</span>
            <span>{shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}</span>
          </div>
          <div className="mt-1 flex justify-between border-t border-[var(--border)] pt-2.5 text-base font-semibold">
            <span>مبلغ قابل پرداخت</span>
            <span>{formatToman(total)}</span>
          </div>

          <Link
            href="/checkout/"
            className="btn-cta mt-2 flex h-12 w-full items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
          >
            ادامه جهت تسویه حساب
          </Link>
        </div>
      </div>

      {/* GIFT GREETING CARD MODAL */}
      {giftTargetKey && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setGiftTargetKey(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--bg-primary)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold">طرح کارت تبریک</h2>
              <button
                type="button"
                className="floating-icon"
                onClick={() => setGiftTargetKey(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="mb-4 flex flex-col items-center">
              <button
                type="button"
                className="gift-flip cursor-pointer"
                onClick={() => setGiftFlipped((f) => !f)}
              >
                <div className={`gift-flip-card h-[190px] ${giftFlipped ? 'is-back' : ''}`}>
                  <div className="gift-flip-front flex h-full w-full flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-gradient-to-br from-[#efeae3] to-[#fde2e4] p-4 text-center text-[#111]">
                    <Gift size={28} />
                    <span className="mt-2 text-xs font-semibold">SHIKSHO GIFT</span>
                    <span className="mt-1 text-[10px] opacity-75">
                      برای دیدن پشت کارت بزنید
                    </span>
                  </div>
                  <div className="gift-flip-back flex flex-col justify-between p-4 text-right text-[#111]">
                    <p className="text-xs leading-5">
                      {giftMsg || 'چند کلمه برای عزیزتان بنویسید...'}
                    </p>
                    <p className="text-[11px] font-semibold">
                      {giftFrom ? `از طرف: ${giftFrom}` : 'از طرف: شیک‌شو'}
                    </p>
                  </div>
                </div>
              </button>
            </div>

            <form onSubmit={saveGift} className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {GIFT_DESIGNS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setGiftDesignId(d.id)}
                    className={`rounded-xl border px-3 py-1.5 text-xs ${
                      giftDesignId === d.id
                        ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                        : 'border-[var(--border)]'
                    }`}
                  >
                    {d.name}
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="از طرف (نام فرستنده)"
                value={giftFrom}
                onChange={(e) => setGiftFrom(e.target.value)}
                className="shiksho-input h-10 text-xs"
              />
              <textarea
                rows={3}
                placeholder="پیام شما (این پیام را با خط دست روی کارت می‌نویسیم)"
                value={giftMsg}
                onChange={(e) => setGiftMsg(e.target.value)}
                className="shiksho-input text-xs"
              />

              <button
                type="submit"
                className="btn-cta h-11 rounded-xl bg-[var(--cta-bg)] text-xs font-semibold text-[var(--cta-fg)]"
              >
                ثبت کارت تبریک (۹۵٬۰۰۰ ت)
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
