import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MAG_ARTICLES } from '@/data/storefront';

export const metadata: Metadata = {
  title: 'مجله شیک شو',
  description: 'مقالات مد، استایل، نگهداری لباس و سلامت پوشاک در مجله شیک‌شو',
};

export default function MagPage() {
  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear gap-6">
      <h1 className="cms-title">مجله شیک شو</h1>

      <div className="cms-mag-list grid gap-6">
        {MAG_ARTICLES.map((art) => (
          <Link
            key={art.slug}
            href={art.href}
            className="cms-mag-card group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-primary)] transition hover:border-[var(--text-primary)]/40 sm:grid sm:grid-cols-12"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)] sm:col-span-5 sm:aspect-auto sm:h-full">
              <img
                src={art.image}
                alt={art.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="cms-mag-card-body flex flex-col justify-center gap-2 p-5 sm:col-span-7">
              <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                <time>{art.dateFa}</time>
                <span>·</span>
                <span>{art.readTime}</span>
              </div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">{art.title}</h2>
              <p className="line-clamp-3 text-xs leading-6 text-[var(--text-secondary)]">
                {art.excerpt}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
