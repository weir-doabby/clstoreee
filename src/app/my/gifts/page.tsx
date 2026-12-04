'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Ticket } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function MyGiftsPage() {
  const { vouchers, showToast, mounted } = useStore();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!mounted) return <main className="page-shell page-shell-narrow" />;

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopiedCode(code);
    showToast(`کد ${code} کپی شد`);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">کارت هدیه و کدهای تخفیف</h1>
        <Link href="/my/" className="text-xs underline underline-offset-4">
          بازگشت به حساب
        </Link>
      </div>

      <div className="voucher-grid grid gap-4 sm:grid-cols-2">
        {vouchers.map((v) => (
          <div
            key={v.code}
            className={`voucher-ticket rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 ${
              v.used ? 'opacity-50' : ''
            }`}
          >
            <div className="voucher-ticket-top flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="voucher-ticket-icon flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-secondary)]">
                  <Ticket size={18} />
                </span>
                <div>
                  <h2 className="voucher-ticket-title text-sm font-semibold">{v.title}</h2>
                  <p className="voucher-ticket-note text-xs text-[var(--text-secondary)]">
                    {v.amountLabel}
                  </p>
                </div>
              </div>
              <span className="voucher-ticket-date text-[11px] text-[var(--text-muted)]">
                {v.used ? 'استفاده‌شده' : v.expiresAt}
              </span>
            </div>

            <div className="voucher-ticket-tear my-3 border-t border-dashed border-[var(--border)]" />

            <div className="voucher-ticket-code flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-secondary)] px-3 py-2">
              <b>{v.code}</b>
              <button
                type="button"
                onClick={() => copyCode(v.code)}
                className={copiedCode === v.code ? 'is-copied' : ''}
              >
                {copiedCode === v.code ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedCode === v.code ? 'کپی شد' : 'کپی کد'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
