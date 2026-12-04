import type { MetadataRoute } from 'next';
import { getAllCategories, getAllProducts } from '@/lib/catalog';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.GITHUB_PAGES === 'true'
      ? 'https://weir-doabby.github.io/clstoreee'
      : 'https://shiksho.co';
  const staticRoutes = [
    '',
    '/shop/',
    '/product-category/',
    '/mag/',
    '/shiksho_blog/',
    '/our-story/',
    '/contactus/',
    '/rp/',
    '/care-guide/',
    '/terms/',
    '/privacy-p/',
    '/game/',
  ];

  const categories = getAllCategories().map((c) => ({
    url: `${baseUrl}/product-category/${c.slug}/`,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  const products = getAllProducts().map((p) => ({
    url: `${baseUrl}/product/${p.slug}/`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: `${baseUrl}${r}`,
      changeFrequency: 'daily' as const,
      priority: r === '' ? 1.0 : 0.8,
    })),
    ...categories,
    ...products,
  ];
}
