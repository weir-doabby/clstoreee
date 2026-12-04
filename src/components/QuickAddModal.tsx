'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatToman } from '@/lib/format';

export function QuickAddModal() {
  const {
    quickAddProduct,
    setQuickAddProduct,
    addToCart,
    isWishlisted,
    toggleWishlist,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (!quickAddProduct) return;
    const availColor = quickAddProduct.swatches.find((s) => s.available)?.name || quickAddProduct.swatches[0]?.name || '';
    setSelectedColor(availColor);
    setSelectedSize(quickAddProduct.sizes[0] || '');
  }, [quickAddProduct]);

  if (!quickAddProduct) return null;

  const wish = isWishlisted(quickAddProduct.slug);
  const canAdd = quickAddProduct.inStock;

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={() => setQuickAddProduct(null)}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--bg-primary)] p-5 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label={`انتخاب گزینه‌های ${quickAddProduct.title}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={quickAddProduct.image}
              alt={quickAddProduct.title}
              className="h-20 w-16 rounded-lg bg-[var(--bg-secondary)] object-cover"
            />
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                {quickAddProduct.title}
              </h3>
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {formatToman(quickAddProduct.price)}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="floating-icon shrink-0"
            aria-label="بستن"
            onClick={() => setQuickAddProduct(null)}
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4">
          {quickAddProduct.swatches.length > 0 && (
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>رنگ</span>
                <span className="font-medium text-[var(--text-primary)]">
                  {selectedColor}
                </span>
              </div>
              <div className="swatch-row swatch-row--pdp">
                {quickAddProduct.swatches.slice(0, 12).map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    title={sw.name}
                    aria-pressed={selectedColor === sw.name}
                    className={`swatch-hit ${selectedColor === sw.name ? 'swatch-hit--on' : ''} ${
                      !sw.available ? 'opacity-50' : ''
                    }`}
                    onClick={() => setSelectedColor(sw.name)}
                  >
                    <span
                      className={`swatch-dot pointer-events-none ${sw.isLight ? 'swatch-dot--light' : ''} ${
                        selectedColor === sw.name ? 'swatch-dot--selected' : ''
                      }`}
                      style={
                        {
                          background: sw.hex,
                          color: sw.isLight ? '#c8c8c8' : sw.hex,
                          '--swatch-c': sw.isLight ? '#c8c8c8' : sw.hex,
                        } as React.CSSProperties
                      }
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {quickAddProduct.sizes.length > 0 && (
            <div>
              <div className="mb-2 text-xs text-[var(--text-secondary)]">سایز</div>
              <div className="flex flex-wrap gap-2">
                {quickAddProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={selectedSize === sz}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                      selectedSize === sz
                        ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                        : 'border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--brand)]'
                    }`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              disabled={!canAdd}
              className="btn-cta flex h-12 flex-1 items-center justify-center rounded-xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)] disabled:opacity-50"
              onClick={() => {
                if (!canAdd) return;
                addToCart(quickAddProduct, {
                  color: selectedColor,
                  size: selectedSize,
                  quantity: 1,
                });
                setQuickAddProduct(null);
              }}
            >
              {canAdd ? 'افزودن به سبد خرید' : 'ناموجود'}
            </button>
            <button
              type="button"
              aria-label="افزودن به علاقه‌مندی"
              aria-pressed={wish}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] transition ${
                wish
                  ? 'border-[var(--sale-color)] text-[var(--sale-color)]'
                  : 'text-[var(--text-primary)]'
              }`}
              onClick={() => toggleWishlist(quickAddProduct.slug, quickAddProduct.title)}
            >
              <Heart size={18} fill={wish ? 'currentColor' : 'none'} />
            </button>
          </div>

          <Link
            href={`/product/${quickAddProduct.slug}/`}
            className="mt-1 self-center text-xs text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]"
            onClick={() => setQuickAddProduct(null)}
          >
            مشاهده صفحه محصول
          </Link>
        </div>
      </div>
    </div>
  );
}
