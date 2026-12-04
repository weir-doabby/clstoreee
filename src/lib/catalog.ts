import catalogJson from '@/data/catalog.json';
import categoriesJson from '@/data/categories.json';
import { CategoryMeta, Product } from '@/types/store';

const PRODUCTS: Product[] = catalogJson as Product[];
const CATEGORIES: CategoryMeta[] = categoriesJson as CategoryMeta[];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getAllCategories(): CategoryMeta[] {
  return CATEGORIES;
}

export function getProductBySlug(slug: string): Product | undefined {
  const clean = decodeURIComponent(slug).replace(/^\/+|\/+$/g, '');
  return PRODUCTS.find((p) => p.slug === clean || p.slug.toLowerCase() === clean.toLowerCase());
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is Product => Boolean(p));
}

export function getProductsByCategory(catPath: string): Product[] {
  const norm = catPath.replace(/^\/+|\/+$/g, '');
  if (!norm) return PRODUCTS;
  return PRODUCTS.filter((p) =>
    p.categories.some((c) => c === norm || c.startsWith(norm + '/'))
  );
}

export function getProductsByCollection(colSlug: string): Product[] {
  const norm = colSlug.replace(/^\/+|\/+$/g, '');
  return PRODUCTS.filter((p) => p.collections.includes(norm));
}

export function getProductsByBrand(brandSlug: string): Product[] {
  const norm = decodeURIComponent(brandSlug).replace(/^\/+|\/+$/g, '');
  return PRODUCTS.filter((p) => p.brand.slug === norm);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  return PRODUCTS.filter((p) => {
    const haystack = [
      p.title,
      p.slug,
      p.description,
      p.brand.name,
      ...p.swatches.map((s) => s.name),
      ...p.categories,
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}

export interface CatalogFilterParams {
  sort?: string;
  color?: string;
  size?: string;
  stock?: string;
}

export function filterAndSortProducts(list: Product[], params: CatalogFilterParams): Product[] {
  let result = [...list];

  if (params.stock === '1' || params.stock === 'instock') {
    result = result.filter((p) => p.inStock);
  }
  if (params.color) {
    const c = params.color.toLowerCase();
    result = result.filter((p) =>
      p.swatches.some((s) => s.name.toLowerCase().includes(c) || s.hex.toLowerCase() === c)
    );
  }
  if (params.size) {
    const sz = params.size.toLowerCase();
    result = result.filter((p) => p.sizes.some((s) => s.toLowerCase().includes(sz)));
  }

  switch (params.sort) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'popular':
      result.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case 'discount':
      result.sort((a, b) => {
        const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return db - da;
      });
      break;
    default:
      // Featured / in-stock first keeping curated order
      result.sort((a, b) => (a.inStock === b.inStock ? a.id - b.id : a.inStock ? -1 : 1));
      break;
  }

  return result;
}

export function getRelatedProducts(product: Product, limit = 6): Product[] {
  const primaryCat = product.categories[product.categories.length - 1] || product.categories[0];
  const sameCat = PRODUCTS.filter(
    (p) => p.slug !== product.slug && (!primaryCat || p.categories.includes(primaryCat))
  );
  if (sameCat.length >= limit) return sameCat.slice(0, limit);
  const rest = PRODUCTS.filter((p) => p.slug !== product.slug && !sameCat.includes(p));
  return [...sameCat, ...rest].slice(0, limit);
}

export function getCategoryTitle(catPath: string): string {
  const norm = catPath.replace(/^\/+|\/+$/g, '');
  const found = CATEGORIES.find((c) => c.slug === norm);
  return found?.name || 'محصولات';
}
