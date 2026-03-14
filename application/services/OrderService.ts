import { orderRepository, productRepository } from '@/infrastructure/instances';
import { Order } from '@/domain/entities/Order';

export class OrderService {
  async getMyOrders(customerName: string): Promise<Order[]> {
    const allOrders = await orderRepository.getAll();
    return allOrders.filter(o => o.customerName === customerName);
  }

  async createOrder(productId: string, productName: string, customerName: string): Promise<Order> {
    const product = await productRepository.getById(productId);
    
    // Fallback if product not found in mock repo
    const finalProduct = product || {
      id: productId,
      name: productName,
      description: 'Producto pedido vía API',
      price: 0,
      imageUrl: '',
      category: 'General'
    };

    const order: Order = {
      id: Math.floor(Math.random() * 10000).toString(),
      items: [{ product: finalProduct, quantity: 1 }],
      total: finalProduct.price,
      status: 'preparing',
      createdAt: new Date(),
      customerName,
    };

    await orderRepository.save(order);
    return order;
  }
}

export const orderService = new OrderService();
