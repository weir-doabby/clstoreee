'use client';

import React from 'react';
import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function MyNotificationsPage() {
  const { notifications, markAllNotificationsRead, mounted } = useStore();

  if (!mounted) return <main className="page-shell page-shell-narrow" />;

  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">اعلان‌ها</h1>
        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="underline underline-offset-4"
          >
            خوانده شدن همه
          </button>
          <Link href="/my/" className="underline underline-offset-4">
            بازگشت
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`rounded-2xl border p-4 ${
              n.read
                ? 'border-[var(--border)] bg-[var(--bg-primary)]'
                : 'border-[var(--brand)] bg-[var(--bg-secondary)]/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Bell size={15} />
                <span>{n.title}</span>
              </div>
              <span className="text-[11px] text-[var(--text-muted)]">{n.dateFa}</span>
            </div>
            <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)]">{n.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
