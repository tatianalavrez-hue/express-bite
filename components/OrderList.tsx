'use client';

import { Order } from '@/domain/entities/Order';
import { Hourglass, CheckCircle2 } from 'lucide-react';

interface OrderListProps {
  orders: Order[];
}

export default function OrderList({ orders }: OrderListProps) {
  return (
    <div className="space-y-3">
      {orders.map((order) => {
        const isPreparing = order.status === 'preparing' || order.status === 'pending';
        const isReady = order.status === 'ready';
        
        return (
          <div
            key={order.id}
            className={`${
              isPreparing 
                ? 'bg-pink-50 dark:bg-pink-900/10 border-pink-100 dark:border-pink-900/30' 
                : 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30'
            } p-4 rounded-xl border flex items-center justify-between transition-all`}
          >
            <div className="flex items-center gap-3">
              <div className="size-10 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center shadow-sm">
                {isPreparing ? (
                  <Hourglass className="size-5 text-pink-500 animate-pulse" />
                ) : (
                  <CheckCircle2 className="size-5 text-emerald-500" />
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {order.items.length > 0 ? order.items[0].product.name : 'Pedido Mixto'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Orden #{order.id}</p>
              </div>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md shadow-sm ${
              isPreparing 
                ? 'text-pink-600 bg-white dark:bg-slate-800' 
                : 'text-white bg-emerald-500'
            }`}>
              {isPreparing ? 'Preparando' : '¡Listo!'}
            </span>
          </div>
        );
      })}
    </div>
  );
}
