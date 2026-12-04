'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';
import { getProductsBySlugs } from '@/lib/catalog';
import { ProductStrip } from '@/components/ProductStrip';

export function RecentlyViewedStrip() {
  const { recentSlugs, mounted } = useStore();

  const fallbackSlugs = ['women-turtleneck', 'amilia', 'trnch-kht-znnh-alice', 'blwz-yqh-skhy-znnh-milano'];
  const slugsToShow = mounted && recentSlugs.length > 0 ? recentSlugs : fallbackSlugs;
  const products = getProductsBySlugs(slugsToShow).slice(0, 6);

  if (products.length === 0) return null;

  return (
    <ProductStrip
      title="بازدید های اخیر شما"
      href="/shop/"
      products={products}
      colsDesktop={4}
      colsMobile={2}
    />
  );
}
