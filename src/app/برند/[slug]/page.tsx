import React from 'react';
import { BRAND_META } from '@/data/storefront';
import { getProductsByBrand } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export function generateStaticParams() {
  return Object.keys(BRAND_META).map((slug) => ({ slug }));
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug);
  const meta = BRAND_META[cleanSlug];
  const products = getProductsByBrand(cleanSlug);

  return (
    <CatalogBrowser
      title={meta?.title || `برند ${cleanSlug}`}
      subtitle={meta?.desc}
      products={products}
      basePath={`/برند/${cleanSlug}`}
    />
  );
}
