'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ShikshoLogo } from '@/components/Icons';
import { formatToman, toPersianDigits } from '@/lib/format';

export default function OrderReceivedPage() {
  const { lastOrder } = useStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  if (!lastOrder) {
    return (
      <main className="page-shell page-shell-narrow page-shell-nav-clear">
        <div className="empty-state">
          <h1 className="empty-state-title">سفارشی برای نمایش پیدا نشد</h1>
          <Link
            href="/shop/"
            className="btn-cta empty-state-cta inline-flex items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell page-shell-order-received page-shell-nav-clear items-center justify-center py-8">
      <div className="receipt-printer mx-auto">
        <div className="receipt-printer-housing" />
        <div className={`receipt-printer-stage ${ready ? 'is-ready' : ''}`}>
          <div className="receipt-printer-sheet">
            <div className="receipt-paper rounded-b-lg border border-[var(--border)] shadow-lg">
              <div className="receipt-head">
                <div className="receipt-mark">
                  <ShikshoLogo className="receipt-logo site-logo" />
                </div>
                <p className="receipt-stamp flex items-center gap-1 text-[var(--success)]">
                  <CheckCircle2 size={14} />
                  <span>سفارش شما با موفقیت ثبت شد</span>
                </p>
              </div>

              <div className="receipt-token">
                <span className="receipt-token-label">کد پیگیری سفارش</span>
                <p className="receipt-token-num font-mono text-lg font-bold tracking-wider">
                  {lastOrder.token}
                </p>
              </div>

              <div className="receipt-block mt-3 space-y-2 border-b border-dashed border-[var(--border)] pb-3 text-xs">
                {lastOrder.items.map((it, idx) => (
                  <div key={idx} className="receipt-kv flex justify-between gap-2 text-right">
                    <span className="truncate">
                      {it.title} × {toPersianDigits(it.quantity)}
                    </span>
                    <span className="shrink-0 font-medium">{formatToman(it.price * it.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="receipt-block mt-3 space-y-1.5 border-b border-dashed border-[var(--border)] pb-3 text-xs">
                <div className="receipt-kv flex justify-between">
                  <span className="text-[var(--text-secondary)]">ارسال پستی</span>
                  <span>
                    {lastOrder.shippingCost === 0 ? 'رایگان' : formatToman(lastOrder.shippingCost)}
                  </span>
                </div>
                <div className="receipt-kv flex justify-between text-sm font-semibold">
                  <span>مبلغ کل</span>
                  <span>{formatToman(lastOrder.total)}</span>
                </div>
              </div>

              <div className="receipt-deliver py-3 text-right text-xs">
                <span className="receipt-deliver-label block text-[11px] text-[var(--text-muted)]">
                  تحویل به:
                </span>
                <p className="mt-1 font-medium">
                  {lastOrder.address.firstName} {lastOrder.address.lastName}
                </p>
                <p className="receipt-address mt-0.5 text-[var(--text-secondary)]">
                  {lastOrder.address.province}، {lastOrder.address.city}، {lastOrder.address.streetAddress1}
                </p>
                <p className="receipt-phone mt-0.5 font-mono text-[var(--text-secondary)]" dir="ltr">
                  {lastOrder.address.mobile}
                </p>
              </div>

              <p className="receipt-thanks pb-5 text-xs text-[var(--text-secondary)]">
                از انتخاب شما سپاسگزاریم — زمان تحویل ۴ تا ۷ روز کاری
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="order-received-actions mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/my/orders/"
          className="order-received-btn rounded-xl border border-[var(--border)] px-5 py-2.5 text-xs font-medium"
        >
          پیگیری در سفارش‌های من
        </Link>
        <Link
          href="/shop/"
          className="btn-cta rounded-xl bg-[var(--cta-bg)] px-6 py-2.5 text-xs font-semibold text-[var(--cta-fg)]"
        >
          بازگشت به فروشگاه
        </Link>
      </div>
    </main>
  );
}
