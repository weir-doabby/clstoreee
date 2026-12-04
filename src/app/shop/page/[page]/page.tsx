import React from 'react';
import { getAllProducts } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export function generateStaticParams() {
  const totalPages = Math.max(1, Math.ceil(getAllProducts().length / 24));
  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  }));
}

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
