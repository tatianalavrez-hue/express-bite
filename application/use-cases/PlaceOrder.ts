import { OrderRepository } from '../../domain/repositories/OrderRepository';
import { Order, OrderItem } from '../../domain/entities/Order';

export class PlaceOrder {
  constructor(private orderRepository: OrderRepository) {}

  async execute(customerName: string, items: OrderItem[]): Promise<Order> {
    const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    
    const order: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items,
      total,
      status: 'pending',
      createdAt: new Date(),
      customerName,
    };

    await this.orderRepository.save(order);
    return order;
  }
}
