import React from 'react';
import {
  LATEST_TILE_SLUGS,
  LOOKBOOK_SETS,
  TRENDING_SLUGS,
} from '@/data/storefront';
import { getAllProducts, getProductsBySlugs } from '@/lib/catalog';
import { Product } from '@/types/store';
import { HeroBanner } from '@/components/HeroBanner';
import { CategoryPills } from '@/components/CategoryPills';
import { ProductStrip } from '@/components/ProductStrip';
import { LookbookStage } from '@/components/LookbookStage';
import { ProductTiles } from '@/components/ProductTiles';
import { RecentlyViewedStrip } from '@/components/RecentlyViewedStrip';

export default function HomePage() {
  const trendingProducts = getProductsBySlugs(TRENDING_SLUGS);
  const latestProducts = getProductsBySlugs(LATEST_TILE_SLUGS);

  const lookbookSlugs = Array.from(
    new Set(LOOKBOOK_SETS.flatMap((s) => s.items))
  );
  const lookbookProducts = getProductsBySlugs(lookbookSlugs);
  const productsMap: Record<string, Product> = {};
  for (const p of lookbookProducts) {
    productsMap[p.slug] = p;
  }

  // fallback safety
  const all = getAllProducts();
  const safeTrending = trendingProducts.length > 0 ? trendingProducts : all.slice(0, 6);
  const safeLatest = latestProducts.length > 0 ? latestProducts : all.slice(0, 12);

  return (
    <main className="page-shell-home">
      <h1 className="sr-only">شیک‌شو</h1>

      <div className="home-feed">
        <HeroBanner />

        <div className="home-magnet-rest">
          <div className="home-magnet-body">
            <CategoryPills />

            <ProductStrip
              title="محصولات پرطرفدار"
              href="/shop/"
              products={safeTrending}
              colsDesktop={4}
              colsMobile={2}
            />

            <LookbookStage sets={LOOKBOOK_SETS} productsMap={productsMap} />

            <ProductTiles
              title="جدیدترین ها"
              href="/shop/"
              products={safeLatest}
            />

            <RecentlyViewedStrip />
          </div>
        </div>
      </div>
    </main>
  );
}
