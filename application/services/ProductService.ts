import { productRepository } from '@/infrastructure/instances';
import { Product } from '@/domain/entities/Product';

export class ProductService {
  async getAllProducts(): Promise<Product[]> {
    return productRepository.getAll();
  }
}

export const productService = new ProductService();
