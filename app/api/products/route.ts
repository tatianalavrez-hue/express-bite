import { NextResponse } from 'next/server';
import { productService } from '@/application/services/ProductService';

export async function GET() {
  try {
    const products = await productService.getAllProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error('API Error (Products):', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
