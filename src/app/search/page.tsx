'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getAllProducts, searchProducts } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

function SearchResultsView() {
  const searchParams = useSearchParams();
  const q = (searchParams.get('q') || '').trim();
  const products = q ? searchProducts(q) : getAllProducts().slice(0, 24);

  return (
    <CatalogBrowser
      title={q ? `نتایج جستجو برای «${q}»` : 'جستجوی محصولات'}
      products={products}
      basePath="/search"
    />
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<main className="page-shell page-shell-narrow" />}>
      <SearchResultsView />
    </Suspense>
  );
}
