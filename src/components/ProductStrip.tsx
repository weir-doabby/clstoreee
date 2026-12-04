import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Product } from '@/types/store';
import { ProductCard } from '@/components/ProductCard';

export function ProductStrip({
  title,
  href,
  products,
  colsDesktop = 4,
  colsMobile = 2,
}: {
  title: string;
  href?: string;
  products: Product[];
  colsDesktop?: number;
  colsMobile?: number;
}) {
  if (!products.length) return null;

  return (
    <div className="px-4">
      <section
        className="product-strip-wrap"
        style={
          {
            '--cols-m': colsMobile,
            '--cols-d': colsDesktop,
          } as React.CSSProperties
        }
      >
        <div className="mb-4 flex items-end justify-between gap-3 px-1">
          <div>
            <h2 className="text-lg font-medium text-[var(--text-primary)]">{title}</h2>
          </div>
          {href && (
            <Link aria-label="مشاهده همه" className="section-see-all pressable" href={href}>
              <ArrowLeft size={20} strokeWidth={1.75} />
            </Link>
          )}
        </div>

        <div className="product-strip-track scrollbar-hide flex snap-x snap-mandatory overflow-x-auto pb-1">
          {products.map((product, idx) => (
            <div key={product.slug} className="product-strip-card snap-start">
              <ProductCard product={product} priority={idx < 4} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
