import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { SHOP_CATEGORY_CARDS } from '@/data/storefront';

export const metadata: Metadata = {
  title: 'دسته‌بندی‌ها',
};

export default function ProductCategoriesDirectoryPage() {
  return (
    <main className="page-shell page-shell-nav-clear gap-6">
      <h1 className="text-2xl font-medium">دسته‌بندی‌ها</h1>

      <div
        className="shop-cat-grid"
        style={{ '--shop-d': 3 } as React.CSSProperties}
      >
        {SHOP_CATEGORY_CARDS.map((card) => (
          <Link key={card.href} className="shop-cat-card pressable group" href={card.href}>
            <span className="shop-cat-frame">
              <img
                src={card.image}
                alt={card.name}
                className="shop-cat-img"
                loading="lazy"
                decoding="async"
              />
              <span className="shop-cat-label">
                <span className="shop-cat-name">{card.name}</span>
                <ChevronLeft size={16} className="shop-cat-chev" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
