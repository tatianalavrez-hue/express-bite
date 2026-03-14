import { NextResponse } from 'next/server';
import { orderService } from '@/application/services/OrderService';

export async function GET() {
  try {
    const orders = await orderService.getMyOrders('Current User');
    return NextResponse.json(orders);
  } catch (error) {
    console.error('API Error (Orders GET):', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId, productName } = body;

    if (!productId || !productName) {
      return NextResponse.json({ error: 'Missing productId or productName' }, { status: 400 });
    }

    const newOrder = await orderService.createOrder(productId, productName, 'Current User');
    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('API Error (Orders POST):', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
