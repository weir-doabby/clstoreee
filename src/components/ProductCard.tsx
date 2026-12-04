'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '@/types/store';
import { useStore } from '@/context/StoreContext';
import { formatToman, toPersianDigits } from '@/lib/format';

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { isWishlisted, toggleWishlist, setQuickAddProduct, mounted } = useStore();
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);

  const wishlisted = mounted && isWishlisted(product.slug);
  const visibleSwatches = product.swatches.slice(0, 6);
  const extraCount =
    product.extraSwatches ||
    Math.max(0, product.swatches.length - visibleSwatches.length);

  const displayImage =
    product.images[activeSwatchIdx % product.images.length] || product.image;

  return (
    <article className="product-card group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-secondary)]">
        <Link
          className="absolute inset-0"
          aria-label={product.title}
          href={`/product/${product.slug}/`}
        >
          <img
            src={displayImage}
            alt={product.title}
            className="product-card-img h-full w-full object-cover"
            width={400}
            height={533}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </Link>

        {!product.inStock && (
          <span className="pointer-events-none absolute start-2 top-2 z-10 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            ناموجود
          </span>
        )}

        <button
          type="button"
          aria-pressed={wishlisted}
          aria-label="افزودن به علاقه‌مندی"
          className="pressable-icon absolute end-2 top-2 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full product-card-wish"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.slug, product.title);
          }}
        >
          <Heart
            size={18}
            strokeWidth={1.75}
            className={wishlisted ? 'shiksho-heart-pop fill-current text-[var(--sale-color)]' : ''}
          />
        </button>

        <button
          type="button"
          className="product-card-cart pressable-icon"
          aria-label={`مشاهده گزینه‌های ${product.title}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setQuickAddProduct(product);
          }}
        >
          <ShoppingBag size={16} strokeWidth={1.75} />
        </button>
      </div>

      <div className="product-card-info flex flex-col items-center gap-0.5 pt-2.5 text-center">
        <Link
          className="flex flex-col items-center gap-0.5"
          href={`/product/${product.slug}/`}
        >
          <h2 className="product-card-title line-clamp-2 text-[13px] font-normal leading-5">
            {product.title}
          </h2>
          <div className="flex flex-wrap items-baseline justify-center gap-2 pt-0.5 text-[13px]">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="price-original text-xs text-[var(--text-muted)] line-through">
                {formatToman(product.originalPrice)}
              </span>
            )}
            <span
              className={
                product.originalPrice && product.originalPrice > product.price
                  ? 'price-sale font-semibold text-[var(--sale-color)]'
                  : ''
              }
            >
              {formatToman(product.price)}
            </span>
          </div>
        </Link>

        {visibleSwatches.length > 0 && (
          <div className="swatch-row">
            {visibleSwatches.map((sw, idx) => (
              <button
                key={sw.name + idx}
                type="button"
                title={sw.name}
                aria-pressed={activeSwatchIdx === idx}
                className={`swatch-dot ${sw.isLight ? 'swatch-dot--light' : ''} ${
                  activeSwatchIdx === idx ? 'swatch-dot--selected' : ''
                }`}
                style={
                  {
                    background: sw.hex,
                    color: sw.isLight ? '#c8c8c8' : sw.hex,
                    '--swatch-c': sw.isLight ? '#c8c8c8' : sw.hex,
                  } as React.CSSProperties
                }
                onClick={() => setActiveSwatchIdx(idx)}
              />
            ))}
            {extraCount > 0 && (
              <span className="swatch-dot swatch-dot--extra" aria-label={`${toPersianDigits(extraCount)} رنگ بیشتر`}>
                +{toPersianDigits(extraCount)}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
