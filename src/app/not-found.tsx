import React from 'react';
import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <main className="page-shell page-not-found page-shell-nav-clear items-center justify-center text-center">
      <div className="not-found-art mx-auto flex flex-col items-center">
        <div className="not-found-number select-none">404</div>
      </div>
      <h1 className="mt-2 text-2xl font-medium">این صفحه پیدا نشد</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        ممکن است آدرس تغییر کرده یا محصول مورد نظر جابه‌جا شده باشد.
      </p>
      <div className="not-found-actions mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="btn-cta not-found-primary rounded-xl bg-[var(--cta-bg)] px-6 py-3 text-sm font-semibold text-[var(--cta-fg)]"
        >
          صفحه اصلی
        </Link>
        <Link
          href="/shop/"
          className="rounded-xl border border-[var(--border)] px-6 py-3 text-sm font-medium"
        >
          مشاهده فروشگاه
        </Link>
      </div>
    </main>
  );
}
