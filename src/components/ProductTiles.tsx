import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Product } from '@/types/store';

export function ProductTiles({
  title,
  href,
  products,
}: {
  title: string;
  href?: string;
  products: Product[];
}) {
  if (!products.length) return null;

  return (
    <section aria-label={title} className="product-tiles-section">
      <div className="mb-4 flex items-end justify-between gap-3 px-5">
        <h2 className="text-lg font-medium text-[var(--text-primary)]">{title}</h2>
        {href && (
          <Link aria-label="مشاهده همه" className="section-see-all pressable" href={href}>
            <ArrowLeft size={20} strokeWidth={1.75} />
          </Link>
        )}
      </div>

      <div
        className="product-tiles"
        style={{ '--tiles-m': 4, '--tiles-d': 6 } as React.CSSProperties}
      >
        {products.map((item) => (
          <Link
            key={item.slug}
            className="product-tiles-item"
            href={`/product/${item.slug}/`}
            title={item.title}
          >
            <img
              src={item.image}
              alt={item.title}
              className="product-tiles-img"
              width={400}
              height={533}
              loading="lazy"
              decoding="async"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
