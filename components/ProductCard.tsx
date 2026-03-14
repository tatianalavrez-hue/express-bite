'use client';

import { Product } from '@/domain/entities/Product';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

export default function ProductCard({ product, onOrder }: ProductCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-100 dark:border-slate-700 group shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-square">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-3">
        <p className="font-bold text-sm text-slate-900 dark:text-white">{product.name}</p>
        <p className="text-primary font-bold text-sm mt-1">
          ${product.price.toLocaleString('es-CL')}
        </p>
        <button
          onClick={() => onOrder(product)}
          className="w-full mt-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 py-2 rounded-lg text-xs font-bold hover:bg-primary hover:text-white hover:border-primary transition-colors uppercase tracking-wider text-slate-700 dark:text-slate-200"
        >
          Pedir
        </button>
      </div>
    </div>
  );
}
