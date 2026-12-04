import React from 'react';
import type { Metadata } from 'next';
import { getAllProducts, searchProducts } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export const metadata: Metadata = {
  title: 'جستجو',
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const cleanQ = q.trim();
  const products = cleanQ ? searchProducts(cleanQ) : getAllProducts().slice(0, 24);

  return (
    <CatalogBrowser
      title={cleanQ ? `نتایج جستجو برای «${cleanQ}»` : 'جستجوی محصولات'}
      products={products}
      basePath="/search"
    />
  );
}
