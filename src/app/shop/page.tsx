import React from 'react';
import type { Metadata } from 'next';
import { getAllProducts } from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export const metadata: Metadata = {
  title: 'فروشگاه',
  description: 'مشاهده و خرید تمام مدل‌های پوشاک زنانه و محصولات شیک‌شو',
};

export default function ShopPage() {
  const products = getAllProducts();
  return <CatalogBrowser title="فروشگاه" products={products} basePath="/shop" />;
}
