'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { Product } from '@/types/store';
import { ProductCard } from '@/components/ProductCard';
import { toPersianDigits } from '@/lib/format';

const PAGE_SIZE = 24;

export function CatalogBrowser({
  title,
  subtitle,
  products,
  initialPage = 1,
  basePath = '/shop',
  subLinks,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  initialPage?: number;
  basePath?: string;
  subLinks?: { label: string; href: string }[];
}) {
  const [sort, setSort] = useState<'featured' | 'popular' | 'price_asc' | 'price_desc' | 'discount'>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(initialPage);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set).slice(0, 14);
  }, [products]);

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) =>
      p.swatches.forEach((s) => {
        if (!map.has(s.name)) map.set(s.name, s.hex);
      })
    );
    return Array.from(map.entries()).slice(0, 18);
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (inStockOnly) list = list.filter((p) => p.inStock);
    if (selectedSize) list = list.filter((p) => p.sizes.includes(selectedSize));
    if (selectedColor) {
      list = list.filter((p) => p.swatches.some((s) => s.name === selectedColor));
    }
    switch (sort) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'discount':
        list.sort((a, b) => {
          const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
          const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
          return db - da;
        });
        break;
      default:
        list.sort((a, b) => (a.inStock === b.inStock ? a.id - b.id : a.inStock ? -1 : 1));
    }
    return list;
  }, [products, inStockOnly, selectedSize, selectedColor, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const hasFilters = inStockOnly || Boolean(selectedSize) || Boolean(selectedColor);

  const resetFilters = () => {
    setInStockOnly(false);
    setSelectedSize('');
    setSelectedColor('');
    setPage(1);
  };

  return (
    <main className="page-shell page-shell-nav-clear">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-medium text-[var(--text-primary)]">{title}</h1>
          {subtitle && (
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[var(--text-muted)]">
            {toPersianDigits(filtered.length)} محصول
          </span>

          <button
            type="button"
            onClick={() => {
              setInStockOnly((v) => !v);
              setPage(1);
            }}
            className={`h-9 rounded-xl border px-3 text-xs font-medium transition ${
              inStockOnly
                ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
            }`}
          >
            فقط موجودها
          </button>

          <select
            aria-label="مرتب‌سازی محصولات"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as typeof sort);
              setPage(1);
            }}
            className="h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-xs font-medium text-[var(--text-primary)] outline-none"
          >
            <option value="featured">پیشنهاد شیک‌شو</option>
            <option value="popular">پرطرفدارترین</option>
            <option value="price_asc">ارزان‌ترین</option>
            <option value="price_desc">گران‌ترین</option>
            <option value="discount">بیشترین تخفیف</option>
          </select>

          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition ${
              hasFilters
                ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
            }`}
          >
            <SlidersHorizontal size={14} />
            <span>فیلتر</span>
          </button>
        </div>
      </div>

      {subLinks && subLinks.length > 0 && (
        <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-1">
          {subLinks.map((lnk) => (
            <Link
              key={lnk.href}
              href={lnk.href}
              className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--brand)]"
            >
              {lnk.label}
            </Link>
          ))}
        </div>
      )}

      {filtersOpen && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold">فیلتر پیشرفته</span>
            <div className="flex items-center gap-2">
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-[var(--sale-color)] underline underline-offset-4"
                >
                  پاک کردن فیلترها
                </button>
              )}
              <button
                type="button"
                aria-label="بستن فیلتر"
                className="floating-icon"
                onClick={() => setFiltersOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {availableColors.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-medium text-[var(--text-secondary)]">رنگ</p>
                <div className="flex flex-wrap gap-2">
                  {availableColors.map(([name, hex]) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setSelectedColor(selectedColor === name ? '' : name);
                        setPage(1);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${
                        selectedColor === name
                          ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                          : 'border-[var(--border)] bg-[var(--bg-primary)]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: hex }}
                      />
                      <span>{name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {availableSizes.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-medium text-[var(--text-secondary)]">سایز</p>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setSelectedSize(selectedSize === sz ? '' : sz);
                        setPage(1);
                      }}
                      className={`rounded-full border px-3 py-1 text-xs ${
                        selectedSize === sz
                          ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                          : 'border-[var(--border)] bg-[var(--bg-primary)]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {paged.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-title">محصولی با این فیلترها پیدا نشد</p>
          <p className="empty-state-desc">
            فیلترهای انتخابی را تغییر دهید یا همه محصولات را ببینید.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="btn-cta empty-state-cta h-11 rounded-xl bg-[var(--cta-bg)] px-6 text-xs font-semibold text-[var(--cta-fg)]"
            >
              نمایش همه محصولات
            </button>
          )}
        </div>
      ) : (
        <div className="product-grid">
          {paged.map((p, idx) => (
            <ProductCard key={p.slug} product={p} priority={idx < 4} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          className="catalog-pagination flex items-center justify-center gap-2 pt-2 text-sm"
          aria-label="صفحه‌بندی محصولات"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            className="catalog-pagination-link inline-flex items-center gap-1 disabled:opacity-35"
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <ChevronRight size={16} />
            <span>قبلی</span>
          </button>

          <span className="catalog-pagination-pos">
            صفحه {toPersianDigits(safePage)} از {toPersianDigits(totalPages)}
          </span>

          {basePath === '/shop' && !hasFilters ? (
            <button
              type="button"
              disabled={safePage >= totalPages}
              className="catalog-pagination-link inline-flex items-center gap-1 disabled:opacity-35"
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>بعدی</span>
              <ChevronLeft size={16} />
            </button>
          ) : (
            <button
              type="button"
              disabled={safePage >= totalPages}
              className="catalog-pagination-link inline-flex items-center gap-1 disabled:opacity-35"
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>بعدی</span>
              <ChevronLeft size={16} />
            </button>
          )}
        </nav>
      )}
    </main>
  );
}
