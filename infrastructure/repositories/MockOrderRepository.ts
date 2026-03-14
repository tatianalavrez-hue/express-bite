import { Order } from '../../domain/entities/Order';
import { OrderRepository } from '../../domain/repositories/OrderRepository';

export class MockOrderRepository implements OrderRepository {
  private orders: Order[] = [
    {
      id: '2405',
      items: [],
      total: 2500,
      status: 'preparing',
      createdAt: new Date(),
      customerName: 'Juan Pérez'
    },
    {
      id: '2398',
      items: [],
      total: 3000,
      status: 'ready',
      createdAt: new Date(),
      customerName: 'María García'
    }
  ];

  async save(order: Order): Promise<void> {
    this.orders.push(order);
  }

  async getById(id: string): Promise<Order | null> {
    return this.orders.find(o => o.id === id) || null;
  }

  async getAll(): Promise<Order[]> {
    return this.orders;
  }
}
