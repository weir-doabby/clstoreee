import { NextRequest, NextResponse } from 'next/server';
import { filterAndSortProducts, getAllProducts, getProductsByCategory, searchProducts } from '@/lib/catalog';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'featured';
  const stock = searchParams.get('stock') || '';
  const page = Math.max(1, Number(searchParams.get('page') || 1));
  const limit = Math.min(48, Math.max(1, Number(searchParams.get('limit') || 24)));

  let list = q
    ? searchProducts(q)
    : category
    ? getProductsByCategory(category)
    : getAllProducts();

  list = filterAndSortProducts(list, { sort, stock });
  const total = list.length;
  const items = list.slice((page - 1) * limit, page * limit);

  return NextResponse.json({
    total,
    page,
    totalPages: Math.ceil(total / limit),
    items,
  });
}
