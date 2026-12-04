'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getProductsBySlugs } from '@/lib/catalog';
import { ProductCard } from '@/components/ProductCard';
import { toPersianDigits } from '@/lib/format';

export default function WishlistPage() {
  const { wishlist, mounted } = useStore();
  const products = mounted ? getProductsBySlugs(wishlist) : [];

  return (
    <main className="page-shell page-shell-nav-clear gap-6">
      <div className="flex items-end justify-between">
        <h1 className="text-2xl font-medium">علاقه‌مندی‌ها</h1>
        {products.length > 0 && (
          <span className="text-xs text-[var(--text-muted)]">
            {toPersianDigits(products.length)} محصول
          </span>
        )}
      </div>

      {products.length === 0 ? (
        <div className="empty-state has-art">
          <div className="empty-art empty-art-love mx-auto flex items-center justify-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--es-pink)]/50 text-[var(--sale-color)]">
              <Heart size={46} className="ea-heart fill-current" />
            </div>
          </div>
          <h2 className="empty-state-title">لیست علاقه‌مندی‌ها خالی است</h2>
          <p className="empty-state-desc">
            روی قلب محصولات کلیک کنید تا اینجا برای خرید بعدی ذخیره شوند.
          </p>
          <Link
            href="/shop/"
            className="btn-cta empty-state-cta inline-flex items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
          >
            مرور محصولات
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}
