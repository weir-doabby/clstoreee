'use client';

import React from 'react';
import Link from 'next/link';
import { Package } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatToman, toPersianDigits } from '@/lib/format';

export default function MyOrdersPage() {
  const { orders, mounted } = useStore();

  if (!mounted) return <main className="page-shell page-shell-narrow" />;

  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">سفارش‌های من</h1>
        <Link href="/my/" className="text-xs underline underline-offset-4">
          بازگشت به حساب
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-secondary)] text-[var(--text-muted)]">
            <Package size={28} />
          </div>
          <p className="empty-state-title">هنوز سفارشی ثبت نکرده‌اید</p>
          <Link
            href="/shop/"
            className="btn-cta empty-state-cta inline-flex items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
          >
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((ord) => (
            <article
              key={ord.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 text-xs">
                <div>
                  <span className="text-[var(--text-muted)]">کد سفارش: </span>
                  <strong className="font-mono">{ord.token}</strong>
                </div>
                <span className="rounded-full bg-[var(--success-bg)] px-2.5 py-0.5 font-medium text-[var(--success)]">
                  {ord.statusLabel}
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {ord.items.map((it, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <img src={it.image} alt="" className="h-10 w-8 rounded object-cover" />
                      <span>
                        {it.title} × {toPersianDigits(it.quantity)}
                      </span>
                    </div>
                    <span>{formatToman(it.price * it.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
                <span className="text-[var(--text-muted)]">{ord.createdAtFa}</span>
                <span className="font-semibold">مبلغ کل: {formatToman(ord.total)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
