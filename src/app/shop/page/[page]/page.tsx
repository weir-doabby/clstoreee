import React from 'react';
import { getAllProducts } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export default async function ShopPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const products = getAllProducts();
  return (
    <CatalogBrowser
      title="فروشگاه"
      products={products}
      initialPage={pageNum}
      basePath="/shop"
    />
  );
}
