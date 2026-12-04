import React from 'react';
import { COLLECTION_META } from '@/data/storefront';
import { getAllProducts, getProductsByCollection } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export function generateStaticParams() {
  return Object.keys(COLLECTION_META).map((slug) => ({ slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = COLLECTION_META[slug];
  let products = getProductsByCollection(slug);
  if (products.length === 0) {
    products = getAllProducts().slice(0, 24);
  }

  return (
    <CatalogBrowser
      title={meta?.title || slug}
      subtitle={meta?.subtitle}
      products={products}
      basePath={`/collections/${slug}`}
    />
  );
}
