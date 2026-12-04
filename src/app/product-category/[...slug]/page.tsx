import React from 'react';
import type { Metadata } from 'next';
import {
  getAllCategories,
  getCategoryTitle,
  getProductsByCategory,
} from '@/lib/catalog';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export function generateStaticParams() {
  return getAllCategories().map((c) => ({
    slug: c.slug.split('/').filter(Boolean),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const catPath = slug.join('/');
  return {
    title: getCategoryTitle(catPath),
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const catPath = slug.join('/');
  const title = getCategoryTitle(catPath);
  const products = getProductsByCategory(catPath);
  const allCats = getAllCategories();
  const subLinks = allCats
    .filter((c) => c.slug !== catPath && c.slug.startsWith(catPath + '/'))
    .map((c) => ({
      label: c.name,
      href: `/product-category/${c.slug}/`,
    }));

  return (
    <CatalogBrowser
      title={title}
      products={products}
      subLinks={subLinks}
      basePath={`/product-category/${catPath}`}
    />
  );
}
