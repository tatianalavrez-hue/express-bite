import { MockProductRepository } from './repositories/MockProductRepository';
import { MockOrderRepository } from './repositories/MockOrderRepository';

// Singletons for the mock repositories to simulate a persistent backend
export const productRepository = new MockProductRepository();
export const orderRepository = new MockOrderRepository();
