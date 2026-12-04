import { NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/catalog';

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'shiksho-storefront',
    version: '3.0.0',
    productCount: getAllProducts().length,
  });
}
